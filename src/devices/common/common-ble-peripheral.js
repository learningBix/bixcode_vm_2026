const Buffer = require("buffer").Buffer;
const BLE = require("../../io/ble");
const Base64Util = require("../../util/base64-util");

class CommonPeripheralBLE {
  constructor(runtime, deviceId, originalDeviceId, bleConfig, deviceOpt) {
    this._runtime = runtime;
    this.bleConfig = bleConfig;
    this.deviceOpt = deviceOpt;
    this._ble = null;
    this._deviceId = deviceId;
    this._originalDeviceId = originalDeviceId;
    this._pendingData = [];

    this._readData = null; // Store last read data

    this.reset = this.reset.bind(this);
    this._onConnect = this._onConnect.bind(this);
    this._onMessage = this._onMessage.bind(this);

    this._runtime.registerPeripheralExtension(deviceId, this);
    this._runtime.setRealtimeBaudrate(115200);
  }

  upload(code) {
    const base64Str = Buffer.from(code).toString("base64");
    this._ble.write(
      this.deviceOpt.serviceId,
      this.deviceOpt.characteristicId,
      base64Str,
      "base64"
    );
  }

  uploadFirmware() {}

  abortUpload() {
    if (this._ble) {
      this._ble.disconnect();
    }
  }

  scan() {
    console.log("Scanning for ESP32...");
    if (this._ble) {
      this._ble.disconnect(); // Disconnect any existing connection
    }

    this._ble = new BLE(
      this._runtime,
      this._originalDeviceId,
      {
        filters: [{ services: [this.bleConfig.serviceId] }], // Scan for devices with this service UUID
      },
      // this._onConnect,
      this.reset
      // this._onConnect // Pass function reference
    );
  }

  connect(id) {
    if (this._ble) {
      this._ble.connectPeripheral(id);
    }
  }

  disconnect() {
    if (this._ble) {
      this._ble.disconnect();
    }
    this.reset();
  }

  reset() {}

  isConnected() {
    return this._ble ? this._ble.isConnected() : false;
  }

  write(data) {
    if (!this.isConnected()) return;
    const base64Str = Buffer.from(data).toString("base64");
    console.log("data", data);
    console.log("base64", base64Str);
    this._ble.write(
      this.bleConfig.serviceId,
      this.bleConfig.characteristicId.TX,
      base64Str,
      "base64"
    );


    // const MAX_CHUNK_SIZE = 180;
    // const base64Str = Buffer.from(data).toString("base64");

    // for (let i = 0; i < base64Str.length; i += MAX_CHUNK_SIZE) {
    //   const chunk = base64Str.slice(i, i + MAX_CHUNK_SIZE);
    //   this._ble.write(
    //     this.bleConfig.serviceId,
    //     this.bleConfig.characteristicId.TX,
    //     chunk,
    //     "base64"
    //   );
    // }
  }

  read() {
    if (!this.isConnected()) return;
    console.log("read");
    this._ble
      .read(
        this.bleConfig.serviceId,
        this.bleConfig.characteristicId.RX,
        true,
        (data) => {
          if (data) {
            console.log("readed data", data);
            this._readData = data; // Store read data
            this._onMessage(data);
          }
        }
      )
      .catch((error) => console.error("error reading data", error));
  }
  bleuploadToPeripheral(data) {
    console.log("ble upload to Peripheral", data);

    if (!this.isConnected()) return;

    const base64Str = Buffer.from(data).toString("base64");
    this._ble.bleuploadToPeripheral(
      this.bleConfig.serviceId,
      this.bleConfig.characteristicId.FW,
      base64Str,
      "base64"
    );
  }
  setBaudrate(baudrate) {
    this._ble.setBaudrate(baudrate);
  }

  // Getter to access stored read data
  getReadData() {
    return this._readData;
  }

  readedMessage() {
    const data = this._ble.didReceiveCall(characteristicDidChange, params);
    return data;
  }

  send(message) {
    if (!this.isConnected()) return;
    const data = Base64Util.uint8ArrayToBase64(message);
    console.log(
      `data ${data} message
      ${message}`
    );
    this._ble.write(
      this.bleConfig.serviceId,
      this.bleConfig.characteristicId.TX,
      Base64Util.uint8ArrayToBase64(message),
      "base64"
    );
  }

  _onConnect() {
    this._ble.startNotifications(
      this.bleConfig.serviceId,
      this.bleConfig.characteristicId,
      this._onMessage
    );
  }

  _onMessage(data) {
    this._runtime.emit(this._runtime.constructor.PERIPHERAL_RECIVE_DATA, data);
    return data;
  }
}

module.exports = CommonPeripheralBLE;
