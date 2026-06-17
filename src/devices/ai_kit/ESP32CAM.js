const formatMessage = require("format-message");
const ArgumentType = require("../../extension-support/argument-type");
const BlockType = require("../../extension-support/block-type");
const CommonPeripheral = require("./ble-peripheral.js");
const BLESession = require("./ble-peripheral"); // Your BLESession implementation

// BLE Configuration
const BLE_SERVICE_UUID = "00001234-0000-1000-8000-00805f9b34fb";
const BLE_CHARACTERISTIC_UUID = "00005678-0000-1000-8000-00805f9b34fb";

const DEVICE_CONFIG = {
  type: "ESP32-BLE-Device",
  serviceId: BLE_SERVICE_UUID,
  characteristicId: BLE_CHARACTERISTIC_UUID,
};

const Pins = {
  P0: "0",
  P1: "1",
  P2: "2",
  P3: "3",
  P4: "4",
  P5: "5",
  P6: "6",
  P7: "7",
  P8: "8",
  P9: "9",
  P10: "10",
  P11: "11",
  P12: "12",
  P13: "13",
  P14: "14",
  P15: "15",
  P16: "16",
};

const Level = { High: "1", Low: "0" };

class ESP32BLE extends CommonPeripheral {
  constructor(runtime, deviceId) {
    super(runtime, deviceId, DEVICE_CONFIG);
    this.bleSession = null;
    this.connected = false;
  }

  async connect() {
    try {
      this.bleSession = new BLESession(this.runtime.io.socket);

      await this.bleSession.didReceiveCall("discover", {
        filters: [
          {
            name: "ESP32-CAM",
            services: [BLE_SERVICE_UUID],
          },
        ],
      });

      const { peripheralId } = await new Promise((resolve) => {
        this.bleSession.sendRemoteRequest("didDiscoverPeripheral", resolve);
      });

      await this.bleSession.didReceiveCall("connect", { peripheralId });
      this.connected = true;

      // Setup notifications
      await this.bleSession.didReceiveCall("startNotifications", {
        serviceId: BLE_SERVICE_UUID,
        characteristicId: BLE_CHARACTERISTIC_UUID,
      });
    } catch (error) {
      console.error("Connection failed:", error);
      this.connected = false;
    }
  }

  async sendCommand(command) {
    if (!this.connected) return null;

    try {
      return await this.bleSession.didReceiveCall("write", {
        serviceId: BLE_SERVICE_UUID,
        characteristicId: BLE_CHARACTERISTIC_UUID,
        message: command,
        encoding: "utf8",
        withResponse: true,
      });
    } catch (error) {
      console.error("Command failed:", error);
      return null;
    }
  }

  async readResponse() {
    return new Promise((resolve) => {
      this.bleSession.sendRemoteRequest("characteristicDidChange", (data) => {
        resolve(data.message);
      });
    });
  }

  disconnect() {
    if (this.connected) {
      this.bleSession.didReceiveCall("disconnect", {});
      this.connected = false;
    }
  }
}

class OpenBlockESP32CAM {
  get DEVICE_ID() {
    return "esp32cam";
  }

  constructor(runtime) {
    this.runtime = runtime;
    this.peripheral = new ESP32BLE(runtime, this.DEVICE_ID);
  }

  getInfo() {
    return [
      {
        id: "esp32cam",
        name: "ESP32-CAM",
        color1: "#4C97FF",
        color2: "#3373CC",
        blocks: [
          {
            opcode: "connectDevice",
            text: "connect to ESP32-CAM",
            blockType: BlockType.COMMAND,
          },
          {
            opcode: "setDigitalOutput",
            text: "set pin [PIN] to [LEVEL]",
            blockType: BlockType.COMMAND,
            arguments: {
              PIN: {
                type: ArgumentType.STRING,
                menu: "pins",
                defaultValue: Pins.P0,
              },
              LEVEL: {
                type: ArgumentType.STRING,
                menu: "levels",
                defaultValue: Level.High,
              },
            },
          },
          {
            opcode: "readDigitalPin",
            text: "read digital pin [PIN]",
            blockType: BlockType.BOOLEAN,
            arguments: {
              PIN: {
                type: ArgumentType.STRING,
                menu: "pins",
                defaultValue: Pins.P0,
              },
            },
          },
          {
            opcode: "captureImage",
            text: "capture and download image",
            blockType: BlockType.COMMAND,
          },
        ],
        menus: {
          pins: {
            items: Object.keys(Pins).map((pin) => ({
              text: pin,
              value: Pins[pin],
            })),
          },
          levels: {
            items: [
              { text: "High", value: Level.High },
              { text: "Low", value: Level.Low },
            ],
          },
        },
      },
    ];
  }

  async connectDevice() {
    await this.peripheral.connect();
  }

  async setDigitalOutput(args) {
    const command = `SET ${args.PIN} ${args.LEVEL}`;
    await this.peripheral.sendCommand(command);
  }

  async readDigitalPin(args) {
    const command = `READ ${args.PIN}`;
    const response = await this.peripheral.sendCommand(command);
    return response === Level.High;
  }

  async captureImage() {
    const command = "CAPTURE";
    const imageData = await this.peripheral.sendCommand(command);

    if (imageData) {
      const link = document.createElement("a");
      link.href = `data:image/jpeg;base64,${imageData}`;
      link.download = "esp32-capture.jpg";
      link.click();
    }
  }
}

module.exports = OpenBlockESP32CAM;
