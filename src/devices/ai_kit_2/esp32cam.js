const ArgumentType = require("../../extension-support/argument-type");
const BlockType = require("../../extension-support/block-type");
const BLE = require("../../io/ble");
const Base64Util = require("../../util/base64-util");

// Define the BLE service and characteristic UUIDs
const SERVICE_UUID = "00001234-0000-1000-8000-00805f9b34fb"; // Nordic UART Service
const RX_CHARACTERISTIC_UUID = "00005678-0000-1000-8000-00805f9b34fb"; // RX Characteristic (Write)
const TX_CHARACTERISTIC_UUID = "6E400003-B5A3-F393-E0A9-E50E24DCCA9E"; // TX Characteristic (Notify)

class Scratch3ESP32Blocks {
  constructor(runtime) {
    this.runtime = runtime;

    // Initialize the BLE object as null (will be set in scan())
    this._ble = null;

    // Store the latest data received from the ESP32
    this._latestData = null;

    // Register the extension with the runtime
    this.runtime.registerPeripheralExtension("esp32", this);
  }

  /**
   * Define the extension's metadata and blocks.
   */
  getInfo() {
    return {
      id: "esp32",
      name: "ESP32",
      blockIconURI: "data:image/png;base64,...", // Add a base64-encoded icon if needed
      showStatusButton: true,
      blocks: [
        {
          opcode: "scan",
          blockType: BlockType.COMMAND,
          text: "scan for ESP32",
          arguments: {},
        },
        {
          opcode: "sendCommand",
          blockType: BlockType.COMMAND,
          text: "send command [COMMAND]",
          arguments: {
            COMMAND: {
              type: ArgumentType.STRING,
              defaultValue: "hello",
            },
          },
        },
        {
          opcode: "getData",
          blockType: BlockType.REPORTER,
          text: "get data from ESP32",
          arguments: {},
        },
      ],
    };
  }

  /**
   * Start scanning for the ESP32.
   */
  scan() {
    if (this._ble) {
      this._ble.disconnect(); // Disconnect any existing connection
    }

    // Initialize the BLE object and start scanning
    this._ble = new BLE(
      this.runtime,
      "esp32",
      {
        filters: [
          { services: [SERVICE_UUID] }, // Scan for devices with this service UUID
        ],
      },
      this._onConnect,
      this.reset
    );

    console.log("Scanning for ESP32...");
  }

  /**
   * Send a command to the ESP32 over BLE.
   * @param {object} args - The block arguments.
   */
  sendCommand(args) {
    const command = args.COMMAND; // Get the command from the block
    if (this._ble && this._ble.isConnected()) {
      // Send the command to the ESP32
      this._ble.write(SERVICE_UUID, RX_CHARACTERISTIC_UUID, command, "utf8");
    } else {
      console.warn("Not connected to ESP32");
    }
  }

  /**
   * Get the latest data received from the ESP32.
   * @param {object} args - The block arguments.
   * @returns {string} - The latest data received.
   */
  getData(args) {
    return this._latestData || "No data received";
  }

  /**
   * Handle BLE connection events.
   */
  _onConnect() {
    console.log("Connected to ESP32");

    // Start listening for notifications from the ESP32
    this._ble.read(
      SERVICE_UUID,
      TX_CHARACTERISTIC_UUID,
      true,
      this._onMessage.bind(this)
    );
  }

  /**
   * Handle incoming messages from the ESP32.
   * @param {string} base64 - The incoming data encoded in base64.
   */
  _onMessage(base64) {
    // Decode the base64 data
    const data = Base64Util.base64ToUint8Array(base64);
    this._latestData = new TextDecoder().decode(data); // Convert to a string
    console.log(`Received data from ESP32: ${this._latestData}`);
  }

  /**
   * Reset the BLE connection.
   */
  reset() {
    if (this._ble) {
      this._ble.disconnect();
    }
    this._latestData = null; // Clear the latest data
    console.log("Disconnected from ESP32");
  }
}

module.exports = Scratch3ESP32Blocks;
