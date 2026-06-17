import bluetooth
from machine import Pin
from micropython import const
import time

# === BLE Constants ===
SERVICE_UUID = bluetooth.UUID("12345678-1234-5678-1234-56789abcdef0")
RX_UUID = bluetooth.UUID("6E400003-B5A3-F393-E0A9-E50E24DCCA9E")  # Write Characteristic
TX_UUID = bluetooth.UUID("00005678-0000-1000-8000-00805f9b34fb")  # Notify Characteristic
LOCAL_NAME = "ESP32CAM"

# === GAP Advertisement Data ===
ADV_DATA = (
    b"\x02\x01\x06" +  # Flags
    bytes([len(bytes(SERVICE_UUID)) + 1, 0x07]) + bytes(SERVICE_UUID) +  # 128-bit UUIDs
    bytes([len(LOCAL_NAME) + 1, 0x09]) + LOCAL_NAME.encode()  # Device name
)

# === GPIO Setup ===
# LED or other peripherals
gpio_pins = {
    "2": Pin(2, Pin.OUT),
    "4": Pin(4, Pin.OUT),
    "14": Pin(14, Pin.OUT),
    "15": Pin(15, Pin.OUT)
}

# Motor Pins
M1_A = gpio_pins["2"]
M1_B = gpio_pins["4"]
M2_A = gpio_pins["14"]
M2_B = gpio_pins["15"]

# Sensor or Input Pin
input_pin = Pin(12, Pin.IN, Pin.PULL_DOWN)

# === BLE Events ===
_IRQ_CENTRAL_CONNECT = const(1)
_IRQ_CENTRAL_DISCONNECT = const(2)
_IRQ_GATTS_WRITE = const(3)


class BLEServer:
    def __init__(self):
        self.ble = bluetooth.BLE()
        self.ble.active(True)
        self.ble.irq(self.irq_handler)

        # **Define Service and Characteristics**
        self.tx_char = (TX_UUID, bluetooth.FLAG_READ | bluetooth.FLAG_NOTIFY)  # TX = Read & Notify
        self.rx_char = (RX_UUID, bluetooth.FLAG_WRITE)  # RX = Write
        self.service = (SERVICE_UUID, (self.tx_char, self.rx_char))

        ((self.tx_handle, self.rx_handle),) = self.ble.gatts_register_services([self.service])

        self.connections = set()
        self.advertise()

    def irq_handler(self, event, data):
        if event == _IRQ_CENTRAL_CONNECT:
            conn_handle, _, _ = data
            self.connections.add(conn_handle)
            print("Device connected")

        elif event == _IRQ_CENTRAL_DISCONNECT:
            conn_handle, _, _ = data
            self.connections.discard(conn_handle)
            print("Device disconnected")
            self.advertise()  # Restart advertising

        elif event == _IRQ_GATTS_WRITE:
            conn_handle, attr_handle = data
            value = self.ble.gatts_read(attr_handle).decode("utf-8").strip()
            print("Received:", value)  # Print received message
            self.handle_command(value)

    def handle_command(self, value):
        """Process received BLE commands."""
        command = value.lower().strip()
        print("Command received:", command)

        if command == "forward":
            self.move_forward()
            self.send_response("Moving Forward")
        elif command == "backward":
            self.move_backward()
            self.send_response("Moving Backward")
        elif command == "left":
            self.turn_left()
            self.send_response("Turning Left")
        elif command == "right":
            self.turn_right()
            self.send_response("Turning Right")
        elif command == "stop":
            self.stop()
            self.send_response("Robot Stopped")
        else:
            self.send_response("Invalid Command")

    def move_forward(self):
        """Move Robot Forward"""
        M1_A.value(1)
        M1_B.value(0)
        M2_A.value(1)
        M2_B.value(0)

    def move_backward(self):
        """Move Robot Backward"""
        M1_A.value(0)
        M1_B.value(1)
        M2_A.value(0)
        M2_B.value(1)

    def turn_left(self):
        """Turn Robot Left"""
        M1_A.value(0)
        M1_B.value(1)
        M2_A.value(1)
        M2_B.value(0)

    def turn_right(self):
        """Turn Robot Right"""
        M1_A.value(1)
        M1_B.value(0)
        M2_A.value(0)
        M2_B.value(1)

    def stop(self):
        """Stop Robot Movement"""
        M1_A.value(0)
        M1_B.value(0)
        M2_A.value(0)
        M2_B.value(0)

    def send_response(self, message):
        """Ensure ESP32 sends data via BLE Notify & Read."""
        print("Sending:", message)
        self.ble.gatts_write(self.tx_handle, message.encode())  # Write data to characteristic

        # Notify all connected devices
        for conn_handle in self.connections:
            self.ble.gatts_notify(conn_handle, self.tx_handle, message.encode())

    def send_sensor_data(self):
        """Send periodic sensor data (example: sending dummy values)."""
        pin_state = input_pin.value()  # Replace with actual sensor reading
        message = str(pin_state)
        print("Sending:", message)
        self.send_response(message)

    def advertise(self):
        """Start advertising BLE service."""
        print("Advertising...")
        self.ble.gap_advertise(100, adv_data=ADV_DATA)


# === Run the BLE Server ===
ble_server = BLEServer()

# === Keep Running & Send Data Periodically ===
while True:
    ble_server.send_sensor_data()  # Send sensor data periodically
    time.sleep(0.2)  # Adjust frequency as needed
