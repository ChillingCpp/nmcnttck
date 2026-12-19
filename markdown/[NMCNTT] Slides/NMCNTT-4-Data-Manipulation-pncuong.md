---
title: "NMCNTT 4-Data-Manipulation_pncuong"
source: "[NMCNTT] Slides/NMCNTT 4-Data-Manipulation_pncuong.pdf"
type: pdf
pages: 73
---
# NMCNTT 4-Data-Manipulation_pncuong


<!-- page: 1 -->

![Hình trang 1](NMCNTT-4-Data-Manipulation-pncuong.assets/p0001_001.jpeg)

# Session 4: DATA MANIPULATION

---

<!-- page: 2 -->

Data Manipulation

- Computer Architecture
- Machine Language
- Program Execution
- Arithmetic/Logic Instructions
- Communicating with Other Devices
- Other Architectures

---

<!-- page: 3 -->

## COMPUTER ARCHITECTURE

---

<!-- page: 4 -->

## Computer Architecture

- Central Processing Unit (CPU) or processor
    - Arithmetic/Logic unit versus Control unit
    - Registers
      - General purpose
      - Special purpose
    - Cache memory
- Main memory
- Bus
- Motherboard
- I/O devices

---

<!-- page: 5 -->

## CPU and main memory connected via

a bus

![Hình trang 5](NMCNTT-4-Data-Manipulation-pncuong.assets/p0005_002.png)

---

<!-- page: 6 -->

## Motherboards

- The motherboard is the main printed circuit board containing:
    - Buses, or electrical

![Hình trang 6](NMCNTT-4-Data-Manipulation-pncuong.assets/p0006_003.jpeg)

pathways found in a computer. Buses allow data to travel among the various components.

    - CPU, RAM,
    - Slots, heat sink/fan assembly, BIOS chip, chip set, sockets, internal and external connectors, various ports, and the embedded wires that interconnect the motherboard components.

---

<!-- page: 7 -->

## Central Processing Unit

- Brain of the computer.
- Processor.
- The CPU executes a program, which is a sequence of stored **instructions**:
    - Reduced Instruction Set Computer (RISC)
    - Complex Instruction Set Computer (CISC)

![Hình trang 7](NMCNTT-4-Data-Manipulation-pncuong.assets/p0007_004.jpeg)

---

<!-- page: 8 -->

## Central Processing Unit

- Some CPUs incorporate hyperthreading (siêu phân luồng) or **hypertransport** (siêu vận tải) to enhance the performance of the CPU.
- The amount of data that a CPU can process at one time depends on the size of the processor data bus.
    - Speed of the CPU is measured in cycles per second megahertz (MHz) or gigahertz (GHz).
- Overclocking is a technique used to make a processor work at a faster speed than its original specification.

---

<!-- page: 9 -->

## Central Processing Unit

The latest processor technology has resulted in CPU manufacturers finding ways to incorporate more than one CPU core onto a single chip.

Dual Core CPU

Triple Core CPU –

Quad Core CPU

Hexa-Core CPU

Octa-Core CPU

Deca-Core CPU

![Hình trang 9](NMCNTT-4-Data-Manipulation-pncuong.assets/p0009_005.jpeg)

---

<!-- page: 10 -->

## Arithmetic/Logic Unit

- Subsystem that performs addition, subtraction, and comparison for equality, AND, OR, NOT, XOR, …
- Components
    - Registers, interconnections between components, and the ALU circuitry
- Register
    - Storage cell that holds the operands of an arithmetic operation and holds its result
- Bus
    - Path for electrical signals

---

<!-- page: 11 -->

## Register

- Registers are similar to RAM with following minor differences
    - They do not have a numeric memory address but are accessed by a special register designator such as A, X or R0
    - They can be accessed much more quickly than regular memory cells
    - They are not used for general purpose storage but for specific purposes such as holding the operands for an upcoming arithmetic computations.
- A typical ALU has 16, 32 or 64 registers.

---

<!-- page: 12 -->

## Register

- Register: example of 3-bit register

![Hình trang 12](NMCNTT-4-Data-Manipulation-pncuong.assets/p0012_006.png)

![Hình trang 12](NMCNTT-4-Data-Manipulation-pncuong.assets/p0012_007.jpeg)

*Source: Chun-Jen Tsai, ics12, National Chiao Tung University*

---

<!-- page: 13 -->

## Control Unit

- Responsible for interpreting the program instructions and controlling the operation
    - Tasks: fetch, decode, and execute
- Directs the operation of the other units by providing timing and control signals
- Directs the flow of data between the CPU and the other devices.
- Regulated by system clock speed

---

<!-- page: 14 -->

![Hình trang 14](NMCNTT-4-Data-Manipulation-pncuong.assets/p0014_008.jpeg)

---

<!-- page: 15 -->

## Terminology

- Stored program
    - A program can be encoded as bit patterns and stored **in main memory**.
    - CPU can then extract the instructions and **execute** them.
    - Program to be executed can be altered easily.
    - Special form of data

---

<!-- page: 16 -->

## Terminology

- When we ask others to do something, we use human language
    - Cumbersome and ambiguous for computers to decode and execute
- Machine instruction: An instruction (or command) encoded as a bit pattern recognizable by the CPU
- Machine language: The set of all instructions recognized by a machine
    - Concise: easy to decode
    - Precise: An instruction can be executed only in one way

---

<!-- page: 17 -->

## Machine Language Philosophies

- Reduced Instruction Set Computing (RISC)
    - Few, simple, efficient, and fast instructions
    - Examples: PowerPC from Apple/IBM/Motorola and ARM
- Complex Instruction Set Computing (CISC)
    - Many, convenient, and powerful instructions
    - Example: Intel

---

<!-- page: 18 -->

## Types of Machine Instruction

- Data Transfer
    - copy data from one location to another
- Arithmetic/Logic
    - use existing bit patterns to compute a new bit patterns
- Control
    - direct the execution of the program

---

<!-- page: 19 -->

## Adding values stored in memory

![Hình trang 19](NMCNTT-4-Data-Manipulation-pncuong.assets/p0019_009.png)

*Source: Computer Science - An Overview, 12e*

---

<!-- page: 20 -->

## Dividing values stored in memory

![Hình trang 20](NMCNTT-4-Data-Manipulation-pncuong.assets/p0020_010.png)

---

<!-- page: 21 -->

## Parts of a Machine Instruction

- Op-code (mã lệnh): Specifies which operation to execute
- Operand (tham số): Gives more detailed information about the operation
    - Interpretation of operand varies depending on op-code

---

<!-- page: 22 -->

## Composition of an instruction

![Hình trang 22](NMCNTT-4-Data-Manipulation-pncuong.assets/p0022_011.png)

---

<!-- page: 23 -->

## Decoding the instruction 35A7

![Hình trang 23](NMCNTT-4-Data-Manipulation-pncuong.assets/p0023_012.png)

---

<!-- page: 24 -->

## A Simple Machine Language

| Op-code | Operand | Description |
| --- | --- | --- |
| 1 | RXY | LOAD reg. R from cell XY |
| 2 | RXY | LOAD reg. R with XY |
| 3 | RXY | STORE reg. R at XY |
| 4 | 0RS | MOVE R to S |
| 5 | RST | ADD S and T into R (2’s comp.) |
| 6 | RST | ADD S and T into R (floating pt.) |
| 7 | RST | OR S and T into R |
| 8 | RST | AND S and T into R |
| 9 | RST | XOR S and T into R |
| A | R0X | ROTATE reg. R X times |
| B | RXY | JUMP to XY if R = reg. 0 |
| C | 0 | HALT |

---

<!-- page: 25 -->

# Example

- STORE the bit pattern found in register 5 in the memory cell whose address is A7

![Hình trang 25](NMCNTT-4-Data-Manipulation-pncuong.assets/p0025_013.png)

*Source: Chun-Jen Tsai, ics12, National Chiao Tung University*

---

<!-- page: 26 -->

## A Simple Machine Language

- 14A3: Load
    - The contents of the memory cell located at address A3 to be placed in **register** 4.
- 20A3: Load
    - The value A3 to be placed in register 0.
- 35B1: Store
    - The contents of register 5 to be placed in the memory cell whose address is **B1**.
- 40A4: Move
    - The contents of register A to be copied into register 4.

---

<!-- page: 27 -->

## A Simple Machine Language

- 5726: Add
    - The binary values in registers 2 and 6 to be added and the sum placed in **register** 7.
- 634E: Add
    - The values in registers 4 and E to be added as floating-

**point** values and the result to be placed in register 3.

---

<!-- page: 28 -->

## A Simple Machine Language

- 7CB4: Or
    - The result of ORing the content of registers B and 4 to be placed in **register** C.
- 8045: And
    - The result of ANDing the content of registers 4 and 5 to be placed in **register** 0.
- 95F3: Xor
    - The result of XORing the contents of registers F and 3 to be placed in **register** 5.
- A403: Rotate
    - The content of registers 4 to be rotated 3 bits to the right in a circular fashion.

---

<!-- page: 29 -->

## A Simple Machine Language

- B43C:
    - Compare the contents of register 4 with the contents of

**register** 0.

    - If equal, the pattern 3C would be placed in the program counter so that the next execution executed would be the one located at that memory address.
    - Otherwise, nothing would be done.
- C000:
    - Stop program execution.

---

<!-- page: 30 -->

## An encoded version of the instructions

![Hình trang 30](NMCNTT-4-Data-Manipulation-pncuong.assets/p0030_014.png)

---

<!-- page: 31 -->

## Quiz

- The following are instructions written in the above simple machine language.
    - 368A
    - BADE
    - 803C
    - 40F4

---

<!-- page: 32 -->

## Quiz

- What is the difference between the instructions 15AB and

**25AB** in the simple machine language?

---

<!-- page: 33 -->

## Quiz

- Here are some instructions in English. Translate each of them into the simple machine language.
    - LOAD register number 3 with the hexadecimal 56.
    - ROTATE register number 5 three bits to the right.
    - AND the contents of register A with the contents of register 5 and leave the result in register 0.

---

<!-- page: 34 -->

## Quiz

- Here are some instructions in English. Translate each of them into the simple machine language.
    - LOAD register number 3 with the hexadecimal 56.

2356

    - ROTATE register number 5 three bits to the right.

A503

    - AND the contents of register A with the contents of register 5 and leave the result in register 0. 80A5

---

<!-- page: 35 -->

![Hình trang 35](NMCNTT-4-Data-Manipulation-pncuong.assets/p0014_008.jpeg)

---

<!-- page: 36 -->

## Program Execution

- Controlled by two special-purpose registers
    - Program counter (bộ đếm): address of next instruction
    - Instruction register (chỉ lệnh): current instruction to be executed
- Machine Cycle
    - Fetch
    - Decode
    - Execute

---

<!-- page: 37 -->

![Hình trang 37](NMCNTT-4-Data-Manipulation-pncuong.assets/p0014_008.jpeg)

![Hình trang 37](NMCNTT-4-Data-Manipulation-pncuong.assets/p0037_015.jpeg)

---

<!-- page: 38 -->

## Decoding the instruction B258

![Hình trang 38](NMCNTT-4-Data-Manipulation-pncuong.assets/p0038_016.png)

---

<!-- page: 39 -->

## Program stored in main memory

![Hình trang 39](NMCNTT-4-Data-Manipulation-pncuong.assets/p0039_017.png)

---

<!-- page: 40 -->

## The fetch step of the machine

## cycle

![Hình trang 40](NMCNTT-4-Data-Manipulation-pncuong.assets/p0040_018.png)

*Source: Computer Science - An Overview, 12e*

---

<!-- page: 41 -->

## The fetch step of the machine cycle

![Hình trang 41](NMCNTT-4-Data-Manipulation-pncuong.assets/p0041_019.png)

---

<!-- page: 42 -->

## ARITHMETIC/LOGIC INSTRUCTIONS

---

<!-- page: 43 -->

## Arithmetic/Logic Operations

- Logic: AND, OR, XOR
    - Masking
- Rotate and Shift:
    - circular shift (rotation)
    - logical shift
    - arithmetic shift
- Arithmetic: add, subtract, multiply, divide
    - Precise action depends on how the values are encoded (two’s complement versus floating-point).

---

<!-- page: 44 -->

![Hình trang 44](NMCNTT-4-Data-Manipulation-pncuong.assets/p0014_008.jpeg)

![Hình trang 44](NMCNTT-4-Data-Manipulation-pncuong.assets/p0044_020.png)

![Hình trang 44](NMCNTT-4-Data-Manipulation-pncuong.assets/p0044_021.png)

![Hình trang 44](NMCNTT-4-Data-Manipulation-pncuong.assets/p0044_022.png)

---

<!-- page: 45 -->

![Hình trang 45](NMCNTT-4-Data-Manipulation-pncuong.assets/p0014_008.jpeg)

![Hình trang 45](NMCNTT-4-Data-Manipulation-pncuong.assets/p0045_023.png)

---

<!-- page: 46 -->

![Hình trang 46](NMCNTT-4-Data-Manipulation-pncuong.assets/p0014_008.jpeg)

![Hình trang 46](NMCNTT-4-Data-Manipulation-pncuong.assets/p0046_024.png)

![Hình trang 46](NMCNTT-4-Data-Manipulation-pncuong.assets/p0046_025.png)

---

<!-- page: 47 -->

## Quiz

- What logical operation together with what mask can you use to change ASCII codes of lower characters to uppercase? What about uppercase to lowercase?

![Hình trang 47](NMCNTT-4-Data-Manipulation-pncuong.assets/p0047_026.png)

---

<!-- page: 48 -->

## Quiz

- Identify both the mask and the logical operation needed to accomplish each of the following objectives:

Put 1s in the upper 4 bits of an 8-bit pattern without disturbing the other bits.

Complement the most significant bit of an 8-bit pattern without changing the other bits.

Complement a pattern of 8 bits.

Put a 0 in the least significant bit of an 8-bit pattern without disturbing the other bits.

---

<!-- page: 49 -->

## Quiz

- Identify both the mask and the logical operation needed to accomplish each of the following objectives:

Put 1s in the upper 4 bits of an 8-bit pattern without disturbing the other bits.

**OR 1111 0000**

Complement the most significant bit of an 8-bit pattern without changing the other bits.

**XOR 1000 0000**

Complement a pattern of 8 bits.

**XOR 1111 1111**

Put a 0 in the least significant bit of an 8-bit pattern without disturbing the other bits.

**AND 1111 1110**

---

<!-- page: 50 -->

## Quiz

- Identify both the mask and the logical operation needed to accomplish each of the following objectives:

Put 1s in all but the most significant bit of an 8-bit pattern without disturbing the most significant bit.

Filter out all of the green color component from an RGB bitmap image pixel in which the middle 8 bits of a 24-bit pattern store the green information.

Invert all of the bits in a 24-bit RGB bitmap

Set all the bits in a 24-bit RGB bitmap pixel to 1, indicating the color “white”.

---

<!-- page: 51 -->

## Quiz

- Identify a logical operation (along with a corresponding mask) that, when applied to an input string of 8 bits, produces an output string of all 0s if and only ifs the input string is **1000 0001**.

---

<!-- page: 52 -->

## COMMUNICATING WITH OTHER DEVICES

---

<!-- page: 53 -->

## Communicating with Other

## Devices

- Controller: An intermediary apparatus that handles communication between the computer and a device
    - Specialized controllers for each type of device
    - General purpose controllers (USB and FireWire)
- Port: The point at which a device connects to a computer
- Memory-mapped I/O: CPU communicates with peripheral devices as though they were memory cells

---

<!-- page: 54 -->

## Controllers attached to a

## machine’s bus

![Hình trang 54](NMCNTT-4-Data-Manipulation-pncuong.assets/p0054_027.png)

---

<!-- page: 55 -->

## A conceptual representation of

memory-mapped I/O

![Hình trang 55](NMCNTT-4-Data-Manipulation-pncuong.assets/p0055_028.png)

---

<!-- page: 56 -->

## Communicating with Other Devices

- Direct memory access (DMA):
    - Main memory access by a controller over the bus
- Von Neumann Bottleneck:
    - Insufficient bus speed impedes performance
- Handshaking:
    - The process of coordinating the transfer of data between components

---

<!-- page: 57 -->

## Communicating with Other Devices

- Parallel Communication:
    - Several communication paths transfer bits simultaneously.
- Serial Communication:
    - Bits are transferred one after the other over a single communication path.

---

<!-- page: 58 -->

## Data Communication Rates

- Measurement units
    - Bps: Bits per second
    - Kbps: Kilo-bps (1,000 bps)
    - Mbps: Mega-bps (1,000,000 bps)
    - Gbps: Giga-bps (1,000,000,000 bps)
- Bandwidth: Maximum available rate

---

<!-- page: 59 -->

## Quiz

- Assume that the machine (using the simple machine language as described) uses memory-mapped I/O and that the address B5 is the location within the printer port to which data to be printed should be sent. a. If register 7 contains the ASCII code for the letter A, what machine language instruction should be used to cause that letter to be printed at the printer? b. If the machine executes a million instructions per second, how many times can this character be sent to the printer in one second?

---

<!-- page: 60 -->

## Quiz

- Assume that the machine (using the simple machine language as described) uses memorymapped I/O and that the address B5 is the location within the printer port to which data to be printed should be sent. c. If the printer is capable of printing five traditional pages of text per minute, will it be able to keep up with the characters being sent to it in (b)?

---

<!-- page: 61 -->

## Quiz

- Estimate how long it would take to transfer a 250-page novel (about 500,000 characters) encoded in 16-bit Unicode characters at a transfer rate of 54Mbps.

---

<!-- page: 62 -->

## What’s on the Outside of the Box?

![Hình trang 62](NMCNTT-4-Data-Manipulation-pncuong.assets/p0062_029.jpeg)

---

<!-- page: 63 -->

## What’s on the Outside of the Box?

- Connectors on a notebook may vary

![Hình trang 63](NMCNTT-4-Data-Manipulation-pncuong.assets/p0063_030.jpeg)

---

<!-- page: 64 -->

## Universal serial bus

- USB (universal serial bus) ports
    - Connects up to 127 peripheral devices
    - USB 2.0 (high-speed USB)—fully compatible with USB 1.1 products, cables, and connectors
    - Designed to replace older parallel and serial ports
    - Connects a variety of devices to the computer, including:
      - Keyboards
      - Mice
      - Printers
      - Digital cameras

![Hình trang 64](NMCNTT-4-Data-Manipulation-pncuong.assets/p0064_031.jpeg)

---

<!-- page: 65 -->

## Universal serial bus

- USB 2.0
    - Uses an external bus
    - Supports data transfer rates of 480 Mbps between the computer and the peripheral device
    - Supports hot swapping—ability to connect and disconnect devices without shutting down the computer
    - Plug-and-play (PnP)—allows computers to automatically detect the device when you plug it in
- USB 3.0 (2008): 5Gbps
- USB 3.1 (2013): 10Gbps
- USB hub
    - Device that plugs into existing USB port
    - Contains four or more additional ports

---

<!-- page: 66 -->

## FireWire

- FireWire (1395 ports)
    - Created by Apple in 1995
    - IEEE 1394 Higher Performance Serial Bus, also known as Sony i.Link
    - Offers high-speed connections for dozens of peripheral devices (up to 63)
    - Enables hot swapping and PnP
    - Data transfer rates of FireWire
      - FireWire 400—400 Mbps
      - FireWire 800—800 Mbps
      - Declared “dead” by Steve Jobs.

---

<!-- page: 67 -->

## Video connectors

- VGA (video graphics array)
    - 15-pin male connector—works with standard monitor cables
    - Transmits analog video signals
    - Used for legacy technology cathode ray (CRT) monitors
- DVI (Digital visual Interface) port—lets LCD monitors use digital signals
- Onboard video—video circuitry built into the motherboard where the video connector is on the back of the system unit case

---

<!-- page: 68 -->

## HDMI

- High-Definition Multimedia Interface
  - A video/audio interface for

![Hình trang 68](NMCNTT-4-Data-Manipulation-pncuong.assets/p0068_032.jpeg)

transmitting uncompressed video data, and compressed/uncompressed audio data.

  - Digital replacement for analog video standards.
  - Designed: 2002 (7 companies).
  - HDMI 2.1: 48Gbps.
  - Newer version: 3D, Ethernet data

![Hình trang 68](NMCNTT-4-Data-Manipulation-pncuong.assets/p0068_033.jpeg)

connection, Consumer Electronics Control (CEC) extensions. 68

---

<!-- page: 69 -->

## Additional connectors

- Telephone
- Network
- PC card slot

![Hình trang 69](NMCNTT-4-Data-Manipulation-pncuong.assets/p0069_034.jpeg)

  - PC card
  - ExpressCard
- Sound card
- Game card
- TV/sound capture board

---

<!-- page: 70 -->

## OTHER ARCHITECHTURES

---

<!-- page: 71 -->

## Other Architectures

- Technologies to increase throughput:
    - Pipelining: Overlap steps of the machine cycle
    - Parallel Processing: Use multiple processors simultaneously
      - SISD: No parallel processing
      - MIMD: Different programs, different data
      - SIMD: Same program, different data

![Hình trang 71](NMCNTT-4-Data-Manipulation-pncuong.assets/p0071_035.jpeg)

*Source: Chun-Jen Tsai, ics12, National Chiao Tung University*

---

<!-- page: 72 -->

![Hình trang 72](NMCNTT-4-Data-Manipulation-pncuong.assets/p0014_008.jpeg)

![Hình trang 72](NMCNTT-4-Data-Manipulation-pncuong.assets/p0072_036.jpeg)

---

<!-- page: 73 -->

## Parallel processing

- Method where more than one processor performs at the same time—faster processing

![Hình trang 73](NMCNTT-4-Data-Manipulation-pncuong.assets/p0073_037.jpeg)

---