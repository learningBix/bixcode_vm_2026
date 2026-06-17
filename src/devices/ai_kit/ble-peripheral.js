const Buffer = require("buffer").Buffer;
const BLE = require("../../io/ble"); // Import BLE module
const Base64Util = require("../../util/base64-util");

/**
 * Manage communication with a BLE peripheral over an OpenBlock Link client socket.
 */
class CommonPeripheral {
  /**
   * Construct a BLE communication object.
   * @param {Runtime} runtime - the OpenBlock runtime
   * @param {string} deviceId - the id of the peripheral
   * @param {object} deviceOpt - the device options for BLE communication
   * @param {Array.<string>} pnpidList - a list of compatible peripheral PNP IDs for filtering
   */
  constructor(runtime, deviceId, deviceOpt, pnpidList = []) {
    this._runtime = runtime;
    this.deviceOpt = deviceOpt;
    this._deviceId = deviceId;
    this.pnpidList = pnpidList;

    // Initialize BLE connection
    this._connection = new BLE(
      runtime,
      deviceId,
      {},
      this._onConnect,
      this.reset
    );
    console.log(this._connection);

    this._pendingData = [];
    this.reset = this.reset.bind(this);
    this._onConnect = this._onConnect.bind(this);
    this._onMessage = this._onMessage.bind(this);
  }

  /**
   * Called by the runtime when user wants to scan for a peripheral.
   * Filters by pnpidList if provided or scans all devices if listAll is true.
   * @param {Array.<string>} pnpidList - the array of PNP IDs for filtering
   * @param {boolean} listAll - whether to list all connectable devices
   */
  scan(pnpidList = this.pnpidList, listAll = false) {
    // Disconnect if already connected
    if (this._connection.isConnected()) {
      this._connection.disconnect();
    }

    // Set up filter options for BLE scan
    const filters = listAll
      ? [{ services: ["*"] }]
      : pnpidList && pnpidList.length > 0
      ? [{ services: pnpidList }]
      : undefined;

    // Initiate BLE scan with filters
    this._connection.requestPeripheral({ filters });
  }

  /**
   * Called by the runtime when user wants to upload code to a peripheral.
   * @param {string} code - the code to upload.
   */
  upload(code) {
    const base64Str = Buffer.from(code).toString("base64");
    this._connection.write(
      this.deviceOpt.serviceId,
      this.deviceOpt.characteristicId,
      base64Str
    );
  }

  /**
   * Called by the runtime when user wants to abort the uploading process.
   */
  abortUpload() {
    console.log("BLE upload cannot be aborted yet.");
  }

  /**
   * Called by the runtime when user wants to connect to a certain peripheral.
   * @param {number} id - the id of the peripheral to connect to.
   */
  connect(id) {
    console.log("BLE connected");
    this._connection.connectPeripheral(id);
  }

  /**
   * Disconnect from the peripheral.
   */
  disconnect() {
    this._connection.disconnect();
    this.reset();
  }

  /**
   * Reset all the state and timeout/interval ids.
   */
  reset() {
    // Handle reset logic for BLE if needed
  }

  /**
   * Return true if connected to the peripheral.
   * @return {boolean} - whether the peripheral is connected.
   */
  isConnected() {
    return this._connection.isConnected();
  }

  /**
   * Write data to the BLE peripheral.
   * @param {string} data - the data to write.
   */
  write(data) {
    const base64Str = Buffer.from(data).toString("base64");
    this._connection.write(
      this.deviceOpt.serviceId,
      this.deviceOpt.characteristicId,
      base64Str
    );
  }

  /**
   * Send a message to the BLE socket.
   * @param {Uint8Array} message - the message to write
   */
  send(message) {
    const data = Base64Util.uint8ArrayToBase64(message);
    this._connection.write(
      this.deviceOpt.serviceId,
      this.deviceOpt.characteristicId,
      data
    );
  }

  /**
   * Starts reading data from BLE after it has connected.
   * @private
   */
  _onConnect() {
    // Start reading BLE data
    this._connection.read(
      this.deviceOpt.serviceId,
      this.deviceOpt.characteristicId,
      true,
      this._onMessage
    );
  }

  /**
   * Process the sensor data from the incoming BLE characteristic.
   * @param {object} base64 - the incoming data.
   * @private
   */
  _onMessage(base64) {
    const consoleData = Buffer.from(base64, "base64");
    this._runtime.emit(
      this._runtime.constructor.PERIPHERAL_RECIVE_DATA,
      consoleData
    );
  }
}

module.exports = CommonPeripheral;
