const ArgumentType = require("../../extension-support/argument-type");
const BlockType = require("../../extension-support/block-type");
const BLE = require("../../io/ble");
const Base64Util = require("../../util/base64-util");

// Define the BLE service and characteristic UUIDs
const SERVICE_UUID = "1234567812345678123456789abcdef0"; // Nordic UART Service
const RX_CHARACTERISTIC_UUID = "00005678-0000-1000-8000-00805f9b34fb"; // RX Characteristic (Write)
const TX_CHARACTERISTIC_UUID = "6E400003-B5A3-F393-E0A9-E50E24DCCA9E"; // TX Characteristic (Notify)

class Scratch3ESP32Blocks {
  constructor(runtime) {
    this.runtime = runtime;
    this._ble = null; // BLE object, will be initialized during scanning
    this._latestData = null; // Store latest data received from ESP32
    this._isConnected = false; // Track connection state

    // Register the extension with the runtime
    this.runtime.registerPeripheralExtension("ESP32H", this);

    // Start scanning for the ESP32 when the extension is added
    this.scanForESP32();
  }

  get DEVICE_ID() {
    return "ESP32H";
  }

  getInfo() {
    return [
      {
        id: "esp32cam",
        name: "ESP32",
        showStatusButton: true,
        blocks: [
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
          {
            opcode: "setLED",
            blockType: BlockType.COMMAND,
            text: "set LED [STATE]",
            arguments: {
              STATE: {
                type: ArgumentType.STRING,
                menu: "ledState",
                defaultValue: "on",
              },
            },
          },
        ],
        menus: {
          ledState: {
            items: [
              { text: "On", value: "on" },
              { text: "Off", value: "off" },
            ],
          },
        },
      },
    ];
  }

  scanForESP32() {
    console.log("Scanning for ESP32...");
    if (this._ble) {
      this._ble.disconnect(); // Disconnect any existing connection
    }

    // Initialize the BLE object and start scanning
    this._ble = new BLE(
      this.runtime,
      this.DEVICE_ID,
      {
        filters: [{ services: [SERVICE_UUID] }], // Scan for devices with this service UUID
      },
      this._onConnect.bind(this) // ✅ Pass function reference, not execution!
    );
  }

  _onConnect() {
    console.log("✅ Connected to ESP32!");

    // Start listening for notifications from ESP32
    this._ble.read(
      SERVICE_UUID,
      TX_CHARACTERISTIC_UUID,
      true,
      this._onMessage.bind(this)
    );

    this._isConnected = true; // ✅ Mark device as connected
  }

  _onDeviceFound(peripheral) {
    console.log(`Found device: ${peripheral.name}`);

    // Check if the found device is the correct one to connect to
    if (peripheral.name === "ESP32H") {
      console.log(`Attempting to connect to ${peripheral.name}...`);
      this.connect(peripheral.id); // Attempt to connect to the device
    }
  }

  connect(deviceId) {
    if (this._ble) {
      console.log(`Connecting to device with ID: ${deviceId}`);

      // Handle the connection asynchronously
      this._ble
        .connectPeripheral(deviceId)
        .then(() => {
          this._isConnected = true;
          console.log("Connection established!");
        })
        .catch((error) => {
          console.error("Failed to connect:", error);
        });
    }
  }
  sendCommand(args) {
    const command = args.COMMAND; // Get the command from the block
    if (this._isConnected) {
      // Send the command to the ESP32 only if connected
      try {
        this._ble.write(SERVICE_UUID, RX_CHARACTERISTIC_UUID, command, "utf8");
      } catch (error) {
        console.error("Error sending command:", error);
      }
    } else {
      console.warn("Not connected to ESP32 yet, command will not be sent.");
    }
  }

  getData(args) {
    return this._latestData || "No data received";
  }

  setLED(args) {
    const state = args.STATE; // Get the LED state
    if (this._isConnected) {
      try {
        this._ble.write(SERVICE_UUID, RX_CHARACTERISTIC_UUID, state, "utf8");
        console.log(`LED set to ${state}`);
      } catch (error) {
        console.error("Error setting LED:", error);
      }
    } else {
      console.warn("Not connected to ESP32 yet, LED state change failed.");
    }
  }

  _onMessage(base64) {
    const data = Base64Util.base64ToUint8Array(base64);
    this._latestData = new TextDecoder().decode(data); // Convert to a string
    console.log(`Received data from ESP32: ${this._latestData}`);
  }

  reset() {
    if (this._ble) {
      this._ble.disconnect();
    }
    this._latestData = null; // Clear the latest data
    console.log("Disconnected from ESP32");
  }
}

module.exports = Scratch3ESP32Blocks;
