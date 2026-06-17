const formatMessage = require("format-message");
const ArgumentType = require("../../extension-support/argument-type");
const BlockType = require("../../extension-support/block-type");
const ProgramModeType = require("../../extension-support/program-mode-type");

const CommonPeripheralBLE = require("../common/common-ble-peripheral");

/**
 * The list of BLE device filters.
 * @readonly
 */
const BLE_SERVICE_UUID = "12345678-1234-5678-1234-56789abcdef0"; // Nordic UART Service
const RX_CHARACTERISTIC_UUID = "6e400003-B5a3-1000-8000-00805f9b34fb"; // RX Characteristic (Write)
const TX_CHARACTERISTIC_UUID = "6E400003-B5A3-F393-E0A9-E50E24DCCA9E"; // TX Characteristic (Notify)

const icon =
  "data:image/png;base64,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";
const outputIcon =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAMAAAAp4XiDAAABBVBMVEVHcEwdntk9brYjldI9b7Y0fcEZoNs+brUqi8xAabIlktA+bLUXo90vhscYotw+bLRBaLFAarMemtcUpt8+bLQ9cLcMr+dBaLE9bbUNruU/arNBaLE/a7M/a7QildMjldMNr+Y4d70LsegMsecri8xAabIkldIDuu45d7wvhscMsOc8cbgyg8UOrOU+bbUCu+9AabI8b7ccndg6dbs/a7M3e8AzgMNBaLExhMY3er4nj844eL0PreUEue43er8lktAWpN4zgMMcntkhl9QKs+gItOoItesnkM5BaLE6c7kyg8U/bLQGtuwdm9cgmNUmkc8Qq+M1fsI5d7wuiMg3er8Ksugojs39NnDPAAAASHRSTlMACwv+/QX+Gv7nhVsHhYQTdZNy/SUy/smDcWf3S7FUJoafHFpn8RT+i8RD6HfG2bil0sXDPueovvL1y3eX8mmQ6Ugz59mo6NnrLMIDAAADXUlEQVRIx92Va1+qQBDGZYWU0ADFRAXT1PJuaWZ1ut/OKnkj8vt/lDOzIEe0rNfNzxcg+2dmnnl2CYV+cXAH9VImkynVD7mfra8XWvez/f2Pt7eb106h/i11lOjuJJMzCAa9Hd90SlshId8d70B40AeDjjv1LSnuwpPJeLxz3y1kSqVS5rr16mYqfJXooDadhsOTbuJguYJ7zLQ+MNHL4efEVXSxmF7lg288zDxjos5njFZ7f49G7zYfHbxgdS9HGw/I+Wg0uigL7l0sn0gk8svyCijetbCONOdI+G9+Ahm6yxfHkLkprRGp/nw+b7otC6Gjchh0eIK2uEdsLXYNgj8HaxaKjjM/x6fy+UW8eRVl2oW75ev7vRiK0ILJFgLIWd9x+ikcDbYEMoB2COGU9vBN9eRsP5imatt2FS+K0BIwAEUXU6xuPB4nsIwXsENmhYi0h8OGxtg5Y2rx/EP+7i9LNEEE08xaKyMz+OGw6MKnIMNF09VKKydQ6xhTJQHbgeN8j+qASOzq4dJxLm9XdGG//zujVYi5/5s830ixy6LtOEXh683UmjEFQ3LastoyOCBbbdh2P7WSpByP73qxB1G4TyYZE2lbVo9A7Y3hcGj3Vprk0HgrgrO9hIwmUmoKHuLpsESY4B40ZhAwwgrC80GE1LwpLfwpAQRIpE3pAAsTLWCwRD9Lb7QcrV/dGAuT05SeYvuSKvraue3fxpfBJLh7mkxY+4JJqeguVC2LV7eIfBXedQejU0rdURoVYLJbEI8IGTlKTzzDUGpVdNk1zO0fCIn1xpWbzTLh/JMB+xeZLVXIRy3rVDcMqQpmBYe7/nm4ALOuniS4UvcRhEA7HqcE0B9s9xws3gxssYongHxC1yGdMLvO530tsJFx5QlhTEVX0jkG8b2syjMi0nMcp7p2XIABqMIGnhJCchYZ0SBwhwQp2rZzqq3Jp8Caiq8uWohN161Bh5YupY2jz2SMN0UiKYpiLIeBO3BY3RywBq6hOTWy+cBEGUz5s0MZGZqWSOBfWWmjdmbkUzdoA2Ryg6y2pEhKSTPtTiJfOCii5thMxIGqSJKkqGnRvVfI1x8+I003Imeebf28ytl0LgBUTIl8900mBtTjYjlxoJ+RH336iWZIWSUrnWkk9PvjHzOUsdHKRZRnAAAAAElFTkSuQmCC";
const displayIcon =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAMAAAAp4XiDAAAAulBMVEVHcEwiSpkiSpkiSpkiSpkiSpkiSpkiSpkiSpkiSpkiSpkiSpkiSpkiSpkiSpkiSpkiSpkAzP8fR5joR4ZaebQmT5zLV5MoT5wYue2SnsfvTYqZtNjMocTvWJEBxvsT0/+1nsVxsNpZ2Pvrhq+whbTXTYu5c6fvc6Ij1P+0m8MFzv86n9UmTpy+hbOFyenThrINrudNbq7eocPWap9zyux4ibxwib3Uh7KSoMnAm8K5q86hm8TwdKN7ut9zU8RKAAAAEHRSTlMA9qsF7JnWE0DCYx0rNYF1c+SfjQAAAahJREFUSMedlmt7giAUgIEQ0VIpa3OXrlvlXLt0b7f//7eWKQkKy/F+8cHH9zl4OBwAoIxNA0QwZAxiggJqgws0PN/BTAA7vtf4S6BI+j63ENVKLQsyJdBqqUO4hGkhriKQrQvBA1Xy0ETsAqhZMhx2EUdybMRqgIS5NSxWC6vIgQvrKdA9rwdhNSGt/01LmBqF9RVIT0GKbPWuNSyKrKVhPF6Ji93hRsNhxyXsHRU/H3SWX1daVstO/pl/XEW+7p3uY3irIXzocsWxAcWC0l/dK1itBQVTEDBB+R5HCjYzQWEBQKIyHw/aBfEmStLnRFIQIFolfn3ORrJCANYpZ6OkYAA1Smokk0FVgYCplcwYR1WFaZTceG+rFOXEJKMyMdXvy0bl9xVJTjaSUUmyYimTaNCOC6OylFLBzH+SYUYcDc9MSgUjl+XnnYqZXJZS8YfTE+v9W8p+nQ2noVz8whb76OfMXzJm/EVf2mLCRt6Ocp44/MVoK21koV0sehpK7cKgKZm0PoMGa9LGTQ4LgyPJ5OAzOV5NDnGTq4LJhcTo2mNyuap3hfsFhZKYTxubmG4AAAAASUVORK5CYII=";
const inputIcon =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAMAAAAp4XiDAAAApVBMVEVHcEwzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzPk5OQzMzMxMTHn5+fm5ub/MDDe4uXh4eFqampjY2PLy8tGRkZPT0/W3+Ylpf6SkpI+rfvb29s7Ozutra12wPObzO5bt/fn0dHU1NTQ0NC91+pOs/i7u7tZWVnAwMCenp78Skr+OTnru7vzgYH4ZGTyhoakpKTm1NTOp0QSAAAAD3RSTlMApe0VBPc/esphKZDcM7aW4lY3AAACdElEQVRIx51W65qiMAwFEdFRByRTBBeRi7pexus48/6PtklBoS2sI+ePH9LDyUnStJomw+hZer9jOo7Z6etWz9CeoDu2+h2ngk7fGnf/R+jpxfoJR8HSe42kt5xAa5MZInEKWkd/q5cYjDjBmU2j9BBsNsEhjaYzh5NGgxohY2gSIfGPgQcugG0D/njB0U+IZA6VPBg6V/DT2MXVJcCNU58r6SKna7wTYxbFrq3AjaMZcibvhqrxua8sZKzysP+UdbpDYvhBJSSWZRUOBD5xhmUOBiYxNlUT4WJRlYENcczBox4jiioQbIeLHRMMBRTbqKhPVyfnexBNL5fiM+wpB3oeWo9qHtnPABH1Qe8h4sfSArQvc2L/LjNGkSSV6yHZ53bSBGXGSLHqROoouYyFVexjiEel6Ey2TzJHXNo3yPxkFoD6Xm0dCDBpmACKa+opr9eXy1r505vyyChfUS6yxB7hrQXr6+l8Pl3XkDcby5ZFnilnGlnJ87Wd7xjLViFKfH1wfKFQuMoY2823wHNGZjS0khy4ymq+hOV8hTLXjwI3FMn/5lWCA263jmbe3WNaw/xz69OdclrbQOL07u7f1Ki/NvS4na/yZoTL+U45X8BmO1y+mof02Q31GVKcVyktAivtZ7+1/0gy1CT5pzbJZSlZpZQ3KuXtx64tZYuGaWhLcF1oakul+b2/Ajy1+ZUtFv0REKlbTN7IGK+A0me5kaVxwS2WqFDKcSENpWZKOZSk0ddEEUafOGAbvIAwYKUx/j0V8F07xqXDwhPQcFjUHUkC1CMJOc8PPuddPixfPV6J8/Ih3uaq0OZC0ura0+Zy9bsr3D/NSJdhyQfQywAAAABJRU5ErkJggg==";

const servo_icon =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAMAAAAp4XiDAAABL1BMVEVHcEwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQIAAAAAAAAAAAAAAAAABgkAAAAAAAAAAAAAAAAAAAADOEwGiLkpLi/q//+HlZkGga8AJTEAFRwCBwkAAAAGg7IBP1QAha0AMkIFeqQADBEFgK4AGCEBbJACXX4BQ1sCdJsBKjgAICsCW3oLDQ0CcZgCQVgAGiQCYILi+f9kaWsCOEwBo9UBp9oBR18AZoUCTmqXoqbQ3+S9xMcCS2UDlcnR2d05P0EzNjcTExS9ztTS6O8BNkkiIyQBkb6ywMUsLC2ksrhSW14BRV0FfKhudHdbYWNzfH/c8/qguMUFfqwBUmwEaI0WGRpESk1JUlZSVVaGjpB/io0BtOt5hYkBwPp7f4Fuen4GgriGlJh7kJtzhpFEPdEpAAAAGXRSTlMA3Bon6QWunBD4ePOD0JPiM0VjTG9FgV2srxBxqwAAApNJREFUSMedlmd3okAUhjWiMZbUbcEZDRLEwiBITAJowN5ij5qebPn/v2GxHfSsMqzPF+YDzzkzc9859zocSwIQQv/JnhNOOXIdE8bn0GHJPk2lDk68zhBFUQLhOvanKNrjtlZCbB7s+/wVNs9GDgKHB/eigFU4lgIgxeXpe44EIMmxNhSRfZA58QakRVaWWdFQrAT3qROQcwTILFbgyOfdruw5aUFgZgjzhcCEGJpwWSmRdnQdPhaLWCvp8Pk6UT4Rt1SC90slHA7bUhxf+IUQHYmjRNsQscrXudHOCwAAmrySxVHMWnEfitPtRCkwUZrKE4CGxyRTxIkXc/zLCHpWlQ9FVZCu9B4bRUAE931nLq97mxKO0ZI2QWOkax/FeqZfLjXfWoUxIoKewJl7s5Iv5jroz+B3sauNPzP9fsbA8F4kver3bVauGlphMpg0W1Wt0Moo3fLns9qq17tqX30MejcrVU3XB9LgsTFVBm/lX0q5Vyr1VLWub1FkVH8BktJBnVLxLTOjrPYzil5FR6ebb4ynn1QJIdRSpXFpdopuofrj+zdP4NS1LWN5IGk5Jaf2QKH31BgDGPT49oyqWcRyGAeNznOnAOG0kpEkcYxP8iWbDNF0qiKLfAKX5GX4w0Pj12kqsbFcfS9hm+9lhye2o3K5hg2Fp5JrkEkWo8Q5SFKrkPAGq4Daa9bktUZjFVHI8iGT2zuskh7W3u9uTe5sKOfZ9+sLk2u8Eh9RWQ6iJVC2oRjHf6g2c3PqjbQdha49oK60oGhTiZImMVsbu3i9XuEnXmEhk1qFwVY/nUhfmVSMxFRusXUxQzxsJ2ZglErsXzCNj2YW4TJa63Jl2V53aOI7jAo7DiT/P/b8/3Ble4T7CzLrubSwYbhlAAAAAElFTkSuQmCC";
/**
 * Configuration for the BLE connection.
 * @readonly
 */
const BLE_CONFIG = {
  serviceId: BLE_SERVICE_UUID,
  characteristicId: {
    RX: RX_CHARACTERISTIC_UUID,
    TX: TX_CHARACTERISTIC_UUID,
    FW: "12345678-1234-5678-1234-56789abcdef1",
  },
};

/**
 * Configuration of build and flash. Used by arduino-cli.
 * @readonly
 */
const DIVECE_OPT = {
  type: "esp32",
  fqbn: {
    darwin: "esp8266:esp8266:generic:baud=460800",
    linux: "esp8266:esp8266:generic:baud=460800",
    win32: "esp8266:esp8266:generic:baud=921600",
  },
};

const Pins = {
  GPIO1: "1",
  GPIO2: "2",
  GPIO3: "3",
};

const Level = {
  High: "1",
  Low: "0",
};

const Mode = {
  Input: "INPUT",
  Output: "OUTPUT",
  InputPullup: "INPUT_PULLUP",
};

/**
 * Manage communication with a Arduino Esp32 peripheral over BLE.
 */
class ArduinoEsp32BLE extends CommonPeripheralBLE {
  /**
   * Construct a BLE communication object for Arduino ESP32.
   * @param {Runtime} runtime - the OpenBlock runtime
   * @param {string} deviceId - the id of the extension
   * @param {string} originalDeviceId - the original id of the peripheral, like xxx_arduinoEsp32
   */
  constructor(runtime, deviceId, originalDeviceId) {
    super(
      runtime,
      deviceId,
      originalDeviceId,
      BLE_CONFIG, // BLE configuration with service and characteristics
      DIVECE_OPT
    );
  }

  generateOutputCommand(values) {
    let command = ["ESP32", "Write"];
    if (values) {
      command = command.concat(values.length).concat(values);
    }
    return command;
  }
  /**
   * Set pin mode on the ESP32 device.
   * @param {string} pin - The pin to configure (e.g., "GPIO0").
   * @param {string} mode - The mode to set for the pin (e.g., "INPUT", "OUTPUT").
   */
  setPinMode(pin, mode) {
    const message = mode;
    console.log(message);
    this.sendToRX(message); // Send message to the RX characteristic
  }

  setrobotMode(mode) {
    const message = mode;
    console.log(message);
    this.sendToRX(message); // Send message to the RX characteristic
  }

  // readValue() {
  //   this.sendToTx();
  // }
  /**
   * Set pin level on the ESP32 device.
   * @param {string} pin - The pin to control (e.g., "GPIO0").
   * @param {string} level - The level to set for the pin (e.g., "HIGH", "LOW").
   */
  setPinLevel(pin, level, output) {
    console.log("level", level, "pin", pin);
    if (level === "0") {
      if (pin === "1") {
        const message = `RGB OFF ${pin}`;
        this.sendToRX(message);
        console.log("sended message", message);
      } else if (pin === "2") {
        const message = `RGB OFF 6`;
        this.sendToRX(message);
      } else if (pin === "3") {
        const message = `RGB OFF 4`;
        this.sendToRX(message);
      }
    } else if (level === "1") {
      if (pin === "1") {
        const message = `RGB ON ${pin}`;
        this.sendToRX(message);
      } else if (pin === "2") {
        const message = `RGB ON 6`;
        this.sendToRX(message);
      } else if (pin === "3") {
        const message = `RGB ON 4`;
        this.sendToRX(message);
      }
    }

    // const message = `${pin} set to level ${level}`;
    // Send message to the RX characteristic
  }

  setPinPWMLevel(pin, power, output) {
    // console.log("level", level, "pin", pin);
    if (output === "RGB LED") {
      if (pin === "1") {
        const message = `RGB ${power} ${pin}`;
        // const message = "RGB OFF"
        this.sendToRX(message);
      } else if (pin === "2") {
        const message = `RGB ${power} 6`;
        this.sendToRX(message);
      } else if (pin === "3") {
        const message = `RGB ${power} 4`;
        this.sendToRX(message);
      } else {
        console.error("Invalid pin number. Please use 1, 2, or 3.");
      }
    }
  }

  setServoMotor(pin, angle) {
    if (pin === "1") {
      const message = `servo ${pin} ${angle}`;
      this.sendToRX(message);
    } else if (pin === "2") {
      const message = `servo 6 ${angle}`;
      this.sendToRX(message);
    } else if (pin === "3") {
      const message = `servo 4 ${angle}`;
      this.sendToRX(message);
    }
  }

  readValue_send(type, port) {
    console.log(type, port);
    if (port === "4") {
      const message = `${type} four`;
      // const message = "RGB OFF";
      console.log("sended message", message);

      this.sendToRX(message);
    } else if (port === "5") {
      const message = `${type} five`;
      // const message = "RGB OFF";
      console.log("sended message", message);

      this.sendToRX(message);
    }
  }
  sendDisplayinit() {
    let message = `ds_init`;
    this.sendToRX(message); // Send message to the RX characteristic
  }

  sendDisplaytext(displaytext, size) {
    // console.log("displaytext", displaytext, "x", x, "y", y);
    let message = `display ${size} ${displaytext} `;
    // let message = `display ${displaytext} ${x,y}`;
    this.sendToRX(message); // Send message to the RX characteristic
  }

  sendDisplayLine(x1, x2, y1, y2) {
    let message = `dl ${x1} ${x2} ${y1} ${y2}`;
    // let message = `display ${displaytext} ${x,y}`;
    this.sendToRX(message); // Send message to the RX characteristic
  }

  sendDisplayCircle(x, y, r) {
    let message = `dc ${x} ${y} ${r}`;
    this.sendToRX(message); // Send message to the RX characteristic
  }

  sendDisplayRect(x1, y1, width, height) {
    let message = `dr ${x1} ${y1} ${width} ${height}`;
    this.sendToRX(message); // Send message to the RX characteristic
  }

  sendDisplayClear() {
    let message = `ds_clear`;
    this.sendToRX(message); // Send message to the RX characteristic
  }

  setrobotMode(mode) {
    const message = mode;
    console.log(message);
    this.sendToRX(message); // Send message to the RX characteristic
  }

  /**
   * Send a message to the RX characteristic.
   * @param {string} message - The message to send.
   */
  sendToRX(message) {
    this.write(message);
  }

  sendToTx() {
    console.log("sendToTx");
    this.read();
    this.readedMessage;
  }

  async readValue() {
    console.log("Requesting latest value from ESP32...");
    this.read(); // Trigger the BLE read operation

    // Reduce the delay to minimize lag (try 50ms or less)
    await new Promise((resolve) => setTimeout(resolve, 5));

    // For best performance, refactor to use an event/callback when data is actually received
    // Example (pseudo-code):
    // await new Promise(resolve => this.onReceiveMessage(() => resolve()));

    const rawData = this.getReadData(); // Get raw data (either Base64 or numeric string)
    console.log("Raw Data:", rawData);

    // 1. DECODE BASE64 (if needed)
    let decodedValue;
    try {
      decodedValue = Buffer.from(rawData, "base64").toString("utf-8");
      console.log("Decoded Value:", decodedValue);
    } catch (error) {
      // If it's already a numeric string (not Base64)
      decodedValue = rawData;
    }

    // 2. CONVERT TO INTEGER
    let integerValue;
    if (/^-?\d+$/.test(decodedValue)) {
      // Check if integer string
      integerValue = parseInt(decodedValue, 10);
    } else if (/^-?\d+\.\d+$/.test(decodedValue)) {
      // Check if float string
      integerValue = Math.round(parseFloat(decodedValue));
    } else {
      console.warn("Invalid numeric format, using 0 as default");
      integerValue = 0; // Default value
    }

    console.log("Final Integer Value:", integerValue);
    return rawData; // Return the raw data (Base64 or numeric string)
  }

  /**
   * Receive messages from the TX characteristic (if needed).
   * @param {Function} callback - Function to handle the received message.
   */
  onReceiveMessage(callback) {
    this.onNotify({
      characteristicId: TX_CHARACTERISTIC_UUID,
      callback: callback,
    });
  }
}

/**
 * OpenBlock blocks to interact with a Arduino Esp32 peripheral over BLE.
 */
class OpenBlockArduinoEsp32Device {
  /**
   * @return {string} - the ID of this extension.
   */
  get DEVICE_ID() {
    return "ESP32H";
  }

  /**
   * Construct a set of Arduino blocks.
   * @param {Runtime} runtime - the OpenBlock runtime.
   * @param {string} originalDeviceId - the original id of the peripheral, like xxx_arduinoEsp32
   */
  constructor(runtime, originalDeviceId) {
    /**
     * The OpenBlock runtime.
     * @type {Runtime}
     */
    this.runtime = runtime;

    // Create a new Arduino ESP32 BLE peripheral instance
    this._peripheral = new ArduinoEsp32BLE(
      this.runtime,
      this.DEVICE_ID,
      originalDeviceId
    );
  }

  /**
   * @returns {Array.<object>} metadata for this extension and its blocks.
   */
  getInfo() {
    return [
      {
        id: "pin",
        name: formatMessage({
          id: "arduinoEsp32BLE.category.pins",
          default: "Hive Output",
          description: "The name of the arduino ESP32 device pin category",
        }),
        color1: "#40c22f",
        color2: "#3373CC",
        color3: "#3373CC",
        blockIconURI: outputIcon,

        blocks: [
          {
            opcode: "setOutputPort",
            text: formatMessage({
              id: "arduinoEsp32BLE.pins.setOutputLevel",
              default: "set Output [OUTPUT] with port [PORT] level [LEVEL]",
              description: "arduinoEsp32BLE set pin level",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              OUTPUT: {
                type: ArgumentType.STRING,
                // menu: "ports",
                defaultValue: "RGB LED",
              },
              PORT: {
                type: ArgumentType.STRING,
                menu: "ports",
                defaultValue: Pins.GPIO0,
              },
              LEVEL: {
                type: ArgumentType.STRING,
                menu: "level",
                defaultValue: Level.Low,
              },
            },
          },

          {
            opcode: "setPWMOutputPort",
            text: formatMessage({
              id: "arduinoEsp32BLE.pins.setPWMOutputLevel",
              default: "set PWM Output [OUTPUT] with port [PORT] power [POWER]",
              description: "arduinoEsp32BLE set pin pwm power",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              OUTPUT: {
                type: ArgumentType.STRING,
                // menu: "ports",
                defaultValue: "RGB LED",
              },
              PORT: {
                type: ArgumentType.STRING,
                menu: "ports",
                defaultValue: Pins.GPIO0,
              },
              POWER: {
                type: ArgumentType.OTO100_NUMBER,
                // menu: "level",
                defaultValue: 50,
              },
            },
          },
        ],
        menus: {
          ports: {
            items: Object.keys(Pins).map((pin) => Pins[pin]),
          },
          mode: {
            items: Object.keys(Mode).map((mode) => Mode[mode]),
          },
          level: {
            items: Object.keys(Level).map((level) => Level[level]),
          },
        },
      },
      {
        id: "Input",
        name: formatMessage({
          id: "arduinoEsp32BLE.category.input",
          default: "Hive Input",
          description: "The name of the arduino ESP32 device Input",
        }),
        color1: "#e6b01c",
        color2: "#3373CC",
        color3: "#3373CC",
        blockIconURI: inputIcon,

        blocks: [
          {
            opcode: "sensorRead",
            text: formatMessage({
              id: "arduinoEsp32BLE.pins.sensorRead",
              default: "read sensor [SENSOR] [PORT]",
              description: "arduinoEsp32BLE digital read sensor",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              SENSOR: {
                type: ArgumentType.STRING,
                // menu: "mode",
                defaultValue: "digital",
              },
              PORT: {
                type: ArgumentType.STRING,
                // menu: "mode",
                defaultValue: "4",
              },
            },
          },
          {
            opcode: "digitalReadValue",
            text: formatMessage({
              id: "arduinoEsp32BLE.pins.digitalreadValue",
              default: "get [TYPE] sensor value from port [PORT]",
              description: "arduinoEsp32BLE digital read value",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              PORT: {
                type: ArgumentType.STRING,
                menu: "ports",
                defaultValue: Pins.GPIO0,
              },
              TYPE: {
                type: ArgumentType.STRING,
                // menu: "mode",
                defaultValue: "digital",
              },
            },
          },
          {
            opcode: "analogReadValue",
            text: formatMessage({
              id: "arduinoEsp32BLE.pins.analogReadValue",
              default: "get analog sensor value from port [PORT]",
              description: "arduinoEsp32BLE analog read value",
            }),
            blockType: BlockType.REPORTER,
            arguments: {
              PORT: {
                type: ArgumentType.STRING,
                menu: "ports",
                defaultValue: Pins.GPIO0,
              },
            },
          },
        ],
        menus: {
          ports: {
            items: Object.keys(Pins).map((pin) => Pins[pin]),
          },
          mode: {
            items: Object.keys(Mode).map((mode) => Mode[mode]),
          },
          level: {
            items: Object.keys(Level).map((level) => Level[level]),
          },
        },
      },
      {
        id: "RobotControl",
        name: formatMessage({
          id: "arduinoEsp32BLE.category.robotControl",
          default: "Robot Controls",
          description: "Robot Control",
        }),
        blockIconURI: icon,
        color1: "#4C97FF",
        color2: "#3373CC",
        color3: "#3373CC",

        blocks: [
          //
          // for output pins
          {
            opcode: "roboOpreation",
            text: formatMessage({
              id: "arduinoEsp32BLE.robotControl.roboOpreation",
              default: "robot move [STATE] with [SPEED] % speed",
              description: "robot control",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              STATE: {
                type: ArgumentType.STRING,
                menu: "robotStates", // Added menu for state
                defaultValue: "forward",
              },
              SPEED: {
                type: ArgumentType.NUMBER,
                defaultValue: 50,
              },
            },
          },
          {
            opcode: "roboOpreationwithtime",
            text: formatMessage({
              id: "arduinoEsp32BLE.robotControl.roboOpreationwithtime",
              default:
                "robot move [STATE] with [SPEED] % speed for [TIME] seconds",
              description: "robot control with time",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              STATE: {
                type: ArgumentType.STRING,
                // menu: "ports",
                defaultValue: "forward",
              },
              SPEED: {
                type: ArgumentType.NUMBER,
                defaultValue: 50,
              },
              TIME: {
                type: ArgumentType.NUMBER,
                defaultValue: 1,
              },
            },
          },
          {
            opcode: "stopRobot",
            text: formatMessage({
              id: "arduinoEsp32BLE.robotControl.stopRobot",
              default: "stop robot",
              description: "robot control with time",
            }),
            blockType: BlockType.COMMAND,
          },
        ],
        menus: {
          ports: {
            items: Object.keys(Pins).map((pin) => Pins[pin]),
          },
          robotStates: {
            // Added menu definition for robot states
            items: ["forward", "right", "left", "backward", "stop"],
          },
        },
      },
      //servo
      {
        id: "ServoControl",
        name: formatMessage({
          id: "arduinoEsp32BLE.category.servoControl",
          default: "Servo",
          description: "Servo Control",
        }),
        blockIconURI: servo_icon,
        color1: "#425254",
        color2: "#3373CC",
        color3: "#3373CC",

        blocks: [
          //
          // for output pins
          {
            opcode: "setServoMotor",
            text: formatMessage({
              id: "arduinoEsp32BLE.servoMotor",
              default: "rotate servo motor [PORT] to [ANGLE] degree",
              description: "servo control",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              PORT: {
                type: ArgumentType.STRING,
                // menu: "ports",
                defaultValue: Pins.GPIO1,
              },
              ANGLE: {
                type: ArgumentType.STRING,
                defaultValue: "180",
              },
            },
          },
        ],
        menus: {
          ports: {
            items: Object.keys(Pins).map((pin) => Pins[pin]),
          },
        },
      },
      {
        id: "display",
        name: formatMessage({
          id: "arduinoEsp32BLE.category.display",
          default: "display Options",
          description: "display Options",
        }),
        blockIconURI: displayIcon,
        color1: "#00e64d",
        color2: "#3373CC",
        color3: "#3373CC",

        blocks: [
          //
          // for output pins
          {
            opcode: "display_init",
            text: formatMessage({
              id: "arduinoEsp32BLE.robotControl.setDisplay_init",
              default: " display init",
              description: "set display_init",
            }),
            blockType: BlockType.COMMAND,
          },
          {
            opcode: "display",
            text: formatMessage({
              id: "arduinoEsp32BLE.robotControl.setDisplay",
              default: "set display [DISPLAY] with SIZE [SIZE]",
              description: "set display",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              DISPLAY: {
                type: ArgumentType.STRING,
                // menu: "ports",
                defaultValue: "Hello !",
              },
              SIZE: {
                type: ArgumentType.STRING,
                defaultValue: "0",
              },
            },
          },
          //line
          {
            opcode: "displayLine",
            text: formatMessage({
              id: "arduinoEsp32BLE.robotControl.setDisplayLine",
              default: "draw Line at x1, [X1] y1, [Y1] x2, [X2] y2, [Y2] ",
              description: "set display",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              X1: {
                type: ArgumentType.STRING,
                defaultValue: "0",
              },
              Y1: {
                type: ArgumentType.STRING,
                defaultValue: "0",
              },
              X2: {
                type: ArgumentType.STRING,
                defaultValue: "0",
              },
              Y2: {
                type: ArgumentType.STRING,
                defaultValue: "0",
              },
            },
          },
          // rectangle
          {
            opcode: "displayRect",
            text: formatMessage({
              id: "arduinoEsp32BLE.robotControl.setDisplayRect",
              default:
                "draw rect at x1, [X1] y1, [Y1] width, [WIDTH] height, [HEIGHT] ",
              description: "set display",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              WIDTH: {
                type: ArgumentType.NUMBER,
                // menu: "ports",
                defaultValue: 0,
              },
              HEIGHT: {
                type: ArgumentType.NUMBER,
                // menu: "ports",
                defaultValue: 0,
              },
              X1: {
                type: ArgumentType.NUMBER,
                defaultValue: 0,
              },
              Y1: {
                type: ArgumentType.NUMBER,
                defaultValue: 0,
              },
            },
          },
          // circle
          {
            opcode: "displayCircle",
            text: formatMessage({
              id: "arduinoEsp32BLE.robotControl.setDisplayCircle",
              default: "draw circle at x1, [X1] y1, [Y1] radius [RADIUS] ",
              description: "set display",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              RADIUS: {
                type: ArgumentType.STRING,

                defaultValue: "3",
              },
              X1: {
                type: ArgumentType.STRING,

                defaultValue: "0",
              },
              Y1: {
                type: ArgumentType.STRING,

                defaultValue: "0",
              },
            },
          },
          // text size
          // displaySize: set display text size [SIZE]
          {
            opcode: "displaySize",
            text: formatMessage({
              id: "arduinoEsp32BLE.robotControl.setDisplaySize",
              default: "set display text size [SIZE]",
              description: "set display",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              SIZE: {
                type: ArgumentType.NUMBER,
                // menu: "ports",
                defaultValue: 1,
              },
            },
          },
          {
            opcode: "clearDisplay",
            text: formatMessage({
              id: "arduinoEsp32BLE.robotControl.clearDisplay",
              default: "clear display",
              description: "clear display",
            }),
            blockType: BlockType.COMMAND,
          },
        ],
        menus: {
          ports: {
            items: Object.keys(Pins).map((pin) => Pins[pin]),
          },
        },
      },
    ];
  }

  /**
   * Set pin mode.
   * @param {object} args - the block's arguments.
   * @return {Promise} - a Promise that resolves after the set pin mode is done.
   */
  setPinMode(args) {
    this._peripheral.setPinMode(args.PIN, args.MODE);
    return Promise.resolve();
  }
  setOutputPin(args) {
    this._peripheral.setPinLevel(args.PIN, args.LEVEL);
    return Promise.resolve();
  }

  setOutputPort(args) {
    console.log("arguments", args);
    this._peripheral.setPinLevel(args.PORT, args.LEVEL, args.OUTPUT);
    return Promise.resolve();
  }

  setPWMOutputPort(args) {
    console.log("arguments", args);
    this._peripheral.setPinPWMLevel(args.PORT, args.POWER, args.OUTPUT);
    return Promise.resolve();
  }

  setServoMotor(args) {
    console.log("arguments", args);
    this._peripheral.setServoMotor(args.PORT, args.ANGLE);
    return Promise.resolve();
  }

  roboOpreation(args) {
    this._peripheral.setrobotMode(args.STATE);

    return Promise.resolve();
  }

  sensorRead(args) {
    this._peripheral.readValue_send(args.SENSOR, args.PORT);
    return Promise.resolve();
  }

  async digitalReadValue(args) {
    console.log("Fetching latest read value...");
    const latestValue = await this._peripheral.readValue();

    if (latestValue) {
      console.log("Final Read Value:", latestValue);
      return latestValue;
    } else {
      console.warn("No data received from ESP32.");
      return ""; // Return empty string if no data is available
    }
  }
  /**
   * Set pin level.
   * @param {object} args - the block's arguments.
   * @return {Promise} - a Promise that resolves after the set pin level is done.
   */
  setPinLevel(args) {
    this._peripheral.setPinLevel(args.PIN, args.LEVEL);
    return Promise.resolve();
  }

  display_init() {
    this._peripheral.sendDisplayinit();
    return Promise.resolve();
  }

  display(args) {
    this._peripheral.sendDisplaytext(args.DISPLAY, args.SIZE);
    return Promise.resolve();
  }

  displayLine(args) {
    this._peripheral.sendDisplayLine(args.X1, args.Y1, args.X2, args.Y2);
    return Promise.resolve();
  }

  displayCircle(args) {
    this._peripheral.sendDisplayCircle(args.X1, args.Y1, args.RADIUS);
    return Promise.resolve();
  }

  displayRect(args) {
    this._peripheral.sendDisplayRect(args.X1, args.Y1, args.WIDTH, args.HEIGHT);
    return Promise.resolve();
  }

  clearDisplay() {
    this._peripheral.sendDisplayClear();
    return Promise.resolve();
  }
}

module.exports = OpenBlockArduinoEsp32Device;
