---
title: "NMCNTT 3-NumeralSystems and DataStorage"
source: "[NMCNTT] Slides/NMCNTT 3-NumeralSystems and DataStorage.pdf"
type: pdf
pages: 107
---

# NMCNTT 3-NumeralSystems and DataStorage

<!-- page: 1 -->
![Hình trang 1](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0001_001.jpeg)

### Session 2: Numeral Systems and

### Data Storage

---

---

<!-- page: 2 -->
## Content

- Bits and their Storage
    - Bits, Gates, Flip-Flop
- Main Memory
- Representing Information as Bit Patterns
    - Text, number, images, sound
- Binary System
- Storing Integers
- Storing Fractions
- Mass Storage

---

---

<!-- page: 3 -->
## Question

- How computers store data?
    - Number, text, image, sound, video
- How computers can mapping data to the real world?

---

---

<!-- page: 4 -->
## Bits and their storage

- Bits
- Gates
- Flip-flop

---

---

<!-- page: 5 -->
## Bits

- Binary uses two digits: 0 and 1.
- bit (Binary Digit): smallest unit storing information.
- Can be stored in memory (cell) or register.
- Register 1 byte (8 bit) or 1 word (16 bit), etc.

---

---

<!-- page: 6 -->
## Bits

- Why using 2 digits 0 and 1 to encode data?
- Electronic implementation 0 1 0 1.1V 0.9V 0.2V 0.0V

*Nguồn: Computer System – A Programmer’s Perspective, 3e*

---

---

<!-- page: 7 -->
## Bits

- Easily to encode:
    - Numeric value: 1 & 0
    - Boolean value: true & false
    - Voltage: high & low
    - Punched card: punched & not punched
- Data
- encode using binary system to store in computers

---

---

<!-- page: 8 -->
## Bits – Boolean Operations

- An operation that manipulates one or more

*true/false* values

    - Bit 0 ~ False
    - Bit 1 ~ True
- Specific operations: AND, OR, XOR, NOT
- Why Boolean operations?
    - Computers are built by small components
    - These components can process Boolean operations quite fast

---

---

<!-- page: 9 -->
## Flip-Flop

- A circuit is built from gates that can store one bit
- A circuit produces output (or “preserved”) 0

### or 1, but remain constant until the pulse from another circuit makes it change to another value

![Hình trang 15](Slides-NumeralSystems-and-DataStorage.assets/p0015_009.png)

    - One input line is used to set its stored value to 1 (output is 1)
    - One input line is used to set its stored value to 0 (output is 0)
    - While both input lines are 0, the most recently stored value is preserved

*source: Computer Science - An Overview, 12e*

---

---

<!-- page: 10 -->
## A simple flip-flop circuit

![Hình trang 16](Slides-NumeralSystems-and-DataStorage.assets/p0016_010.png)

---

---

<!-- page: 11 -->
## Flip-Flop

- Setting the output of a flip-flop to 1

![Hình trang 17](Slides-NumeralSystems-and-DataStorage.assets/p0017_011.png)

![Hình trang 17](Slides-NumeralSystems-and-DataStorage.assets/p0017_012.png)

*Source: Computer Science - An Overview, 12e*

---

---

<!-- page: 12 -->
## Flip-Flop

- Setting the output of a flip-flop to 0

![Hình trang 18](Slides-NumeralSystems-and-DataStorage.assets/p0018_013.png)

*Nguồn: Computer Science - An Overview, 12e*

---

---

<!-- page: 13 -->
## Quiz - Flip-Flop?

- If upper input is 1 and lower input is 0, what is the output?

![Hình trang 19](Slides-NumeralSystems-and-DataStorage.assets/p0019_014.png)

*Source: Computer Science - An Overview, 12e*

---

---

<!-- page: 14 -->
## Quiz- Flip-Flop?

![Hình trang 20](Slides-NumeralSystems-and-DataStorage.assets/p0020_015.png)

*Source*：*wikipedia*

---

---

<!-- page: 15 -->
## Flip-flop - Activity

![Hình trang 21](Slides-NumeralSystems-and-DataStorage.assets/p0021_016.png)

---

---

<!-- page: 16 -->
## Example 1

- 01101011
    - Signed bit: 0
    - Exponent: 110
    - Mantissa: 1011
    - .1011
    - 110 = 2 (excess with 3-bit)
    - 10.11 = 2 ¾

---

---

<!-- page: 17 -->
## Example 2

- 00111100
    - Signed bit: 0
    - Exponent: 011
    - Mantissa: 1100
    - .1100
    - 011 = -1 (excess with 3-bit)
    - .01100 = 3/8

---

---

<!-- page: 18 -->
## Example 3

- Encode 1⅛
    - Convert to binary 1.001
    - Mantissa: _ _ _ _ 1 0 0 1
      - From left to right, start with leftmost bit 1
    - Radix point: from .1001 to 1.001
    - Exponent: +1 = 101 (excess 3-bit)
    - Signed bit: 0
    - 1 ⅛ = 01011001

---

---

<!-- page: 19 -->
## Encoding the value 2 5⁄8

      - Truncation error

![Hình trang 79](Slides-NumeralSystems-and-DataStorage.assets/p0079_037.png)

0 110 1010

21/2

**21/2 + 1/8 + 1/8 = ?**

---

---

<!-- page: 20 -->
## Quiz

- The following bytes were originally encoded using odd parity. In which of them do you know that an error has occurred?

![Hình trang 95](Slides-NumeralSystems-and-DataStorage.assets/p0095_042.png)

---

---

<!-- page: 21 -->
## Bits – Boolean Operations

![Hình trang 8](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0008_002.png)

*Source: Computer Science - An Overview, 12e*

---

---

<!-- page: 22 -->
## Gates

- A device that computes a Boolean operation
- Often implemented as (small) electronic circuits:
    - Including: resistor (điện trở), transistor (bóng bán dẫn), Capacitor (tụ điện), diot (điốt), …
    - 0 & 1 ~ voltage

![Hình trang 9](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0009_003.jpeg)

![Hình trang 9](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0009_004.jpeg)

*Nguồn: Wikipedia*

---

---

<!-- page: 23 -->
## A pictorial representation of

## gates

![Hình trang 10](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0010_005.jpeg)

*Nguồn: Computer Science - An Overview, 12e*

---

---

<!-- page: 24 -->
## Example – Simple circuit

![Hình trang 11](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0011_006.png)

*Source Chun-Jen Tsai, ics12, National Chiao Tung University*

---

---

<!-- page: 25 -->
## Quiz

- What are the names of these gates?

![Hình trang 12](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0012_007.png)

---

---

<!-- page: 26 -->
## Quiz

- What input bit patterns will cause the following circuit to produce output of 1?

![Hình trang 13](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0013_008.png)

---

---

<!-- page: 27 -->
## Hexadecimal Notation

- Hexadecimal notation: A shorthand notation for long bit patterns
    - Divides a pattern into groups of four bits each
    - Represents each group by a single symbol
- Example: 10100011 becomes A3

---

---

<!-- page: 28 -->
## The hexadecimal coding system

| Bit pattern | Hexadecimal<br>representation |
| --- | --- |
| 0000 | 0 |
| 0001 | 1 |
| 0010 | 2 |
| 0011 | 3 |
| 0100 | 4 |
| 0101 | 5 |
| 0110 | 6 |
| 0111 | 7 |
| 1000 | 8 |
| 1001 | 9 |
| 1010 | A |
| 1011 | B |
| 1100 | C |
| 1101 | D |
| 1110 | E |
| 1111 | F |

---

---

<!-- page: 29 -->
## Quiz

- What bit patterns are represented by the following hexadecimal patterns?
    - 5FD97
    - 610A
    - ABCD
    - 0100

---

---

<!-- page: 30 -->
![Hình trang 17](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0017_009.jpeg)

---

---

<!-- page: 31 -->
## Introduction

- We know
    - How machines encode information into chain of bits
    - Basic storage devices
- So
    - To store data, machines need to have a million of circuits (a circuit stores 1 bit)
    - Place containing these bits is called Main

***Memory***

---

---

<!-- page: 32 -->
## Introduction

- In additional to Internal memory, machines have other storage devices (called external memory)
    - Magnetic, optical, flash deices
- Storage devices
    - Volatile memory (bộ nhớ khả biến)
      - Requires power to maintain the stored information
    - Non-volatile memory (bộ nhớ bất khả biến)
      - Can retrieve stored information even after having been power cycled

---

---

<!-- page: 33 -->
## Main memory cells

- Cell: A unit of main memory (typically 8 bits which is one **byte**)
    - Most significant bit: the bit at the left (high-order) end of the conceptual row of bits in a memory cell
    - Least significant bit: the bit at the right (low-order) end of the conceptual row of bits in a memory cell
- Organization of a byte-size memory cell
    - Size 8 bits (1 byte)
    - Sequence of bits

![Hình trang 20](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0020_010.png)

---

---

<!-- page: 34 -->
## Main memory address

- Address: A “name” that uniquely identifies one cell in the computer’s main memory
- “Names” are actually numbers

![Hình trang 21](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0021_011.jpeg)

- These numbers are assigned consecutively starting at zero
- Numbering the cells in this manner associates an order to the memory cells

*Source: Computer Science - An Overview, 12e*

---

---

<!-- page: 35 -->
## Terminology

- Random Access Memory (RAM)
    - Memory in which individual cells can be easily accessed in any order
- Dynamic Memory (DRAM)
    - RAM composed of volatile memory

---

---

<!-- page: 36 -->
## Measuring memory capacity

![Hình trang 23](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0023_012.png)

1 bit

0 1

2 bit

0 1 2

3 bit

0 1 3 4 5 n-1 2

![Hình trang 23](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0023_013.png)

2n n bit

…

0…000

      - 1…111 = 2n – 1

---

---

<!-- page: 37 -->
## Measuring memory capacity

**Capacity** **Value** Byte B 8 bit KiloByte KB 210 B = 1024 Byte MegaByte MB 210 KB = 220 Byte GigaByte GB 210 MB = 230 Byte TeraByte TB 210 GB = 240 Byte Peta PB 210 TB = 250 Byte Exabyte EB 210 PB= 260 Byte

---

---

<!-- page: 38 -->
**REPRESENTING INFORMATION** **AS BIT PATTERNS**

---

---

<!-- page: 39 -->
## Representing Text

- Each character (letter, punctuation, etc.) is assigned a unique bit pattern
    - ASCII: Uses patterns of 7-bits to represent most symbols used in written English text
    - ISO developed a number of 8 bit extensions to ASCII, each designed to accommodate a major language group
    - Unicode: Uses patterns of 16-bits to represent the major symbols used in languages world wide (UTF-8, UTF-16,…)

---

---

<!-- page: 40 -->
## The message “Hello.” in ASCII

![Hình trang 27](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0027_014.jpeg)

---

---

<!-- page: 41 -->
## Storage - Represent

- Storage and processing: bit
- Display/represent: character
  - Need to have a map table between the two, do the mapping between numerical values and character values.
- ASCII and Unicode.

---

---

<!-- page: 42 -->
## ASCII

- American

**S**tandard **C**ode for **I**nformation **I**nterchange.

- First edition was published in 1963.
- Based on the English alphabet (‘a’– ‘z’, ‘A’ – ‘Z’).
- ASCII encodes 128 specified characters into seven-bit integers (digits 0 to 9, lowercase letters a to z, uppercase letters A to Z, and punctuation symbols).

---

---

<!-- page: 43 -->
## ASCII – Characters

- Printing characters
    - ‘ ’ (blank): 32 (0x20)
    - ‘0’ -> ‘9’: 48 (0x30) -> 57 (0x39)
    - ‘A’ -> ‘Z’: 65 (0x41) -> 90 (0x5A)
    - ‘a’ -> ‘z’: 97 (0x61) -> 122 (0x7A)
- Non-printing/control characters
    - null: 0
    - ‘ ’ (tab): 9
    - enter/ line feed: 10
    - carriage return: 13

---

---

<!-- page: 44 -->
## ASCII

- ASCII extent: 256 characters.
    - 128 as the first edition.
    - 128 extent to characters including: Greece (‘α’, ‘β’, ‘π’, …), currency (‘£’, ‘¥’, …), …
- ASCII cannot represent characters in other languages such as Vietnamese, Russian, Japanese, Arabic, etc.

---

---

<!-- page: 45 -->
## Unicode

- Unicode is a computing industry standard for the consistent encoding, representation, and handling of text expressed in most of the world's writing systems.
- Containing 1.114.112 code points, divived into 17 regions, each has 65535 (216) code points.

---

---

<!-- page: 46 -->
## Unicode

- There are different in using the Unicode, depending on the storage size of code point
    - UTF – 8: storage size from 1 -> 4 Bytes.
    - UTF – 16: storage size 2 Bytes.
    - UTF – 32: storage size 4 Bytes.

---

---

<!-- page: 47 -->
## Unicode and Vietnamese

- Unicode contains Vietnamese code points is at:
- http://vietunicode.sourceforge.net/charset/ v3.htm

---

---

<!-- page: 48 -->
## Unicode - Font

- Each Unicode set has different ways to be represented.
- Unicode is implemented as a digital data file containing a set of graphically related glyphs, characters, or symbols.
- Fonts support Unicode (with Vietnamese):
    - Times New Roman,
    - Arial,
    - Tahoma,
    - …

---

---

<!-- page: 49 -->
## Representing Numeric Values

- Binary notation: uses bits to represent a number in base two
- Limitations of computer representations of numeric values
    - Overflow: occurs when a value is too big to be represented
    - Underflow: occurs when a value is too small to be represented
    - Truncation: occurs when a value cannot be represented accurately

---

---

<!-- page: 50 -->
## Representing Images

- Bit map techniques
    - Pixel: short for “picture element”
    - Encoding
      - RGB
      - Luminance (cường độ sáng) and chrominance (độ đậm/nhạt của màu)
- Vector: can zoom in/out
- not affected to the quality
    - Scalable
    - TrueType and PostScript

---

---

<!-- page: 51 -->
## Representing Sound

- Sampling techniques: get the amplitude of the sound wave at regular intervals and store the series of values
    - Used for high quality recordings
    - Records actual audio
- Sampling rate (Hertz – Hz)
    - Telephone: 8,000 samples/second – 8 KHz
    - Music: 44,100 samples/second – 44,1 KHz

![Hình trang 38](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0038_015.png)

High definition: 16 bits/sample

Stereo: 32 bits/sample

---

---

<!-- page: 52 -->
## Quiz

- Suppose a stereo recording of one hour of music is encoded using a sample rate of 44,100 samples per second as discussed.
- What is the size of the encoded version?

---

---

<!-- page: 53 -->
![Hình trang 40](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0017_009.jpeg)

---

---

<!-- page: 54 -->
## Binary system

- The traditional decimal system is based on powers of ten.
- The Binary system is based on powers of two
- The base 10 and the binary system

![Hình trang 41](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0041_016.png)

---

---

<!-- page: 55 -->
## Decoding the binary representing

## 100101

![Hình trang 42](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0042_017.jpeg)

---

---

<!-- page: 56 -->
![Hình trang 43](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0017_009.jpeg)

![Hình trang 43](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0043_018.png)

![Hình trang 43](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0043_019.png)

---

---

<!-- page: 57 -->
## Binary additional facts

- Additional table

| + | 0 | 1 |
| --- | --- | --- |
| 0 | 0 | 1 |
| 1 | 1 | 10 |

![Hình trang 44](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0044_020.png)

---

---

<!-- page: 58 -->
## Decoding the binary representation

## (Binary to base 10)

![Hình trang 45](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0045_021.jpeg)

1010.112 = 1*23+0*22+1*21+0*20+1*2-1+1*2-2

1010.112 = 8+0+2+0+0.5+0.25 = 10.7510

---

---

<!-- page: 59 -->
## Quiz

- Convert each of the following base 10 representations to its equivalent binary form:
    - 32
    - 15
    - 27
    - 53

---

---

<!-- page: 60 -->
## Quiz

- Convert each of the following binary representations to its equivalent base 10 form:
    - 11.01
    - 101.111
    - 10.1
    - 110.011
    - 0.101

---

---

<!-- page: 61 -->
## Quiz

- Express the following values in binary notation:

![Hình trang 48](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0048_022.png)

---

---

<!-- page: 62 -->
## Quiz

- Binary to base 10
    - 21.12510

---

---

<!-- page: 63 -->
![Hình trang 50](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0017_009.jpeg)

---

---

<!-- page: 64 -->
## Unsigned Integers

- Representations of quantities are always positive
- Ex: height, weight, ASCII code, etc.
- All bits are used for value
- Max value of 1 unsigned byte:
    - 1111 11112 = 28 – 1 = 25510
- Max value of 1 unsigned word (2 bytes):
    - 1111 1111 1111 11112 = 216 – 1 = 6553510

---

---

<!-- page: 65 -->
## Signed Integers

- Storing/representing of negative and positive integers
- The leftmost bit is used to represent the sign
- Ex:
    - 0 positive: 0101 0011
    - 1 negative: 1101 0011
- Negative integers stored in machine as

**two’s complement** or **excess notation**

---

---

<!-- page: 66 -->
## Two’s complement notation

## systems

- Leftmost bit: sign bit
- One’s complement:
    - Changing all the 0s to 1s, all the 1s to 0s.
    - Ex: 0110 and 1001 are complements
- Two’s complement: add 1 to the one’s complement
    - Ex: 1001 + 0001 = 1010

---

---

<!-- page: 67 -->
## One’s and two’s complements

![Hình trang 54](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0054_023.png)

![Hình trang 54](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0023_012.png)

1 5 (1 byte)

0 One’s complement of 5

1 +

1 Two’s complement of 5

1 + 5

1 Result

---

---

<!-- page: 68 -->
## Coding the value -6 in two’s complement notation using 4 bits

![Hình trang 55](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0055_024.png)

---

---

<!-- page: 69 -->
## Two’s complement notation

## systems

![Hình trang 56](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0056_025.jpeg)

---

---

<!-- page: 70 -->
## Addition problems converted to

## two’s complement notation

![Hình trang 57](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0057_026.png)

---

---

<!-- page: 71 -->
## Quiz

- Convert each of the following two’s complement representations to its equivalence base 10 form:
    - 00011
    - 01111
    - 11100
    - 11010
    - 00000
    - 10000

---

---

<!-- page: 72 -->
## Quiz

- Convert to two’s complement form using patterns of 8 bits:
    - 6
    - -6
    - -17
    - 13
    - -1
    - 0

---

---

<!-- page: 73 -->
## Quiz

- What are the largest and smallest numbers that can be stored if the machine uses bit patterns of the following lengths?
    - A. four
    - B. six
    - C. eight

---

---

<!-- page: 74 -->
## Min and max of signed integers

| N bits | minimum | maximum |
| --- | --- | --- |
| 8 | -2 = -128<br>7 | 2 - 1 = +127<br>7 |
| 16 | -2 = -32,768<br>15 | 2 - 1 = +32,767<br>15 |
| 32 | -2 = -2,147,483,648<br>31 | 2 - 1 = +2,147,483,647<br>31 |
| 64 | -2 = -<br>63<br>9,223,372,036,854,775,808 | 2 -1 =<br>63<br>+9,223,372,036,854,775,807 |

---

---

<!-- page: 75 -->
## Min and max of unsigned integers

| n | Minimum | Maximum |
| --- | --- | --- |
| 8 | 0 | 2 - 1 = 255<br>8 |
| 16 | 0 | 2 - 1 = 65,535<br>16 |
| 32 | 0 | 2 -1 = 4,294,967,295<br>32 |
| 64 | 0 | 2 - 1 = 18,446,744,073,709,551,615<br>64 |

---

---

<!-- page: 76 -->
## Excess

- Another representation of signed integers
- Sign bit – opposite of two’s compement
    - 1 – positive
    - 0 – negative
- Leftmost bit is 1
- number 0
    - 1000
    - 0 (in 4 bits)
    - 100
    - 0 (in 3 bits)

---

---

<!-- page: 77 -->
## Excess

*Two’s complement* *Excess*

![Hình trang 64](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0064_027.jpeg)

![Hình trang 64](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0064_028.png)

---

---

<!-- page: 78 -->
## Excess

*Two’s complement* *Excess*

![Hình trang 65](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0065_029.jpeg)

![Hình trang 65](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0065_030.png)

---

---

<!-- page: 79 -->
![Hình trang 66](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0017_009.jpeg)

---

---

<!-- page: 80 -->
## Fractions

- Floating-points:
    - Consisting of a sign bit, a mantissa field, and an exponent field.
    - Radix point: used to separate integer part and the fraction part of a number
- Mantissa: also fraction/significant

![Hình trang 67](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0067_031.png)

---

---

<!-- page: 81 -->
## Floating points

- Single precision floating point (32 bits)
    - 1 bit (sign) + 8 bits (exponent) + 23 bits (mantissa)
    - Value: from 10-37 to 1038
    - Precision: 7 decimal fraction
- Double precision floating point (64 bits)
    - 15 decimal fraction

---

---

<!-- page: 82 -->
## Fractions

- Single-precision: 32 bits s exp frac 1 8-bits 23-bits
- Double-precision: 64 bits s exp frac 1 11-bits 52-bits
- Extend-precision: 80 bits (Intel only) s exp frac 1 15-bits 63 or 64-bits

---

---

<!-- page: 83 -->
## IEEE-754 32-bit Single-Precision

## Floating-Point Numbers

- IEEE-754:

**N = (-1)^S x 1.F x 2^(E-127)**

    - S: Sign bit
    - F: Fraction part
    - E: Exponent part
    - 127 = 28-1 -1 (excess 8-bit)

---

---

<!-- page: 84 -->
## Example 1

  - 0 10000000 110 0000 0000 0000 0000 0000 Sign bit S = **0** ⇒ positive number E = **1000 0000**B = **128**D Fraction is 1.**11**B (with an implicit leading 1) = 1 + 1×2^-1 + 1×2^-2 = **1.75**D The number is **+1.75** × **2^(128-127) = +3.5D**

---

---

<!-- page: 85 -->
## Example 2

    - 1 01111110 100 0000 0000 0000 0000 0000 Sign bit S = **1** ⇒ negative number E = **0111 1110**B = **126**D Fraction is 1.**1**B (with an implicit leading 1) = 1 + 2^-1 = **1.5**D The number is **-1.5** × **2^(126-127)=-0.75D**

---

---

<!-- page: 86 -->
## IEEE-754 64-bit Double-Precision

## Floating-Point Numbers

- Exponent: excess – 1023
- Fraction: implicit leading bit (before radix point).
    - N = (-1)^S x 1.F x 2^(E-1023)

![Hình trang 73](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0073_032.png)

---

---

<!-- page: 87 -->
## Min and Max of Floating-Point

## Numbers

| Precision | Min | Max |
| --- | --- | --- |
| Single | 1.1754 x 10-38 | 3.40282 x 1038 |
| Double | 2.2250 x 10-308 | 1.7976 x 10308 |

---

---

<!-- page: 88 -->
### COMMUNICATION ERRORS

---

---

<!-- page: 89 -->
## Communication error

- Happening when:
    - Data transferred between components in computer
    - Storing data
- Bits received are not the same with originals
- Reasons:
    - Dirt on disc surface
    - Broken circuit makes reading / writing inaccurate
    - Data transmission line broken
    - Radiation changes the sequence of bits on main memory

---

---

<!-- page: 90 -->
## Techniques

- Parity bits (even vs odd)
- Checkbytes
- Error correcting codes

---

---

<!-- page: 91 -->
## Parity bits

- Error detection is based on: odd-number of bits 1 and even-number of bits 1 is found
    - there must be an error.

![Hình trang 78](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0078_033.png)

---

---

<!-- page: 92 -->
## Checkbyte

- Set of parity bits
- Each parity bit is scattered in the bit patterns
    - For example, a parity bit is associated with every eighth bit in the bit patterns
- Checksum

---

---

<!-- page: 93 -->
## Error-correcting code

- Hamming distance (of two bit patterns):
    - Number of bits in which the patterns differ.
- Example:
    - Hamming(000000, 001111) = 4
    - Hamming(10101100, 01100100) = 3

---

---

<!-- page: 94 -->
## Error-correcting code

![Hình trang 81](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0081_034.jpeg)

---

---

<!-- page: 95 -->
## Error-correcting code

![Hình trang 82](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0082_035.png)

**D** is the answer because it has smallest distance

---

---

<!-- page: 96 -->
## Quiz

- Using the error-correcting code presented before, decode the following messages:

![Hình trang 83](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0083_036.png)

---

---

<!-- page: 97 -->
## Quiz

- Construct a code for the characters A, B, C, D using bit patterns of length five so that the Hamming distance between any two patterns is at least three.

---

---

<!-- page: 98 -->
![Hình trang 85](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0017_009.jpeg)

---

---

<!-- page: 99 -->
## Mass Storage

- On-line versus off-line
- Typically larger than main memory
- Typically less volatile than main memory
- Typically slower than main memory
- Typically lower cost than main memory

---

---

<!-- page: 100 -->
![Trang 87](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0087_page.jpg)

---

---

<!-- page: 101 -->
![Hình trang 88](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0017_009.jpeg)

![Hình trang 88](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0088_037.jpeg)

---

---

<!-- page: 102 -->
## Magnetic disk storage system

![Hình trang 89](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0089_038.jpeg)

---

---

<!-- page: 103 -->
## Magnetic disk storage system

- Seek time
    - Time needed to position the read/write head over the correct track
- Latency
    - Time for the beginning of the desired sector to rotate under the read/write head
- Transfer time
    - Time for the entire sector to pass under the read/write head and have its contents read into or written from memory

---

---

<!-- page: 104 -->
## Magnetic disk storage system

- Given:
    - Rotation speed = 7,200 rev/min=120 rev/sec = 8.33 msec/rev
    - Arm movement time = 0.02 msec to move to an adjacent track
    - On average, the read/write head must move about 300 tracks
    - Number of tracks/surface = 1,000
    - Number of sectors/track = 64
    - Number of bytes/sector = 1,024
- Seek time
    - Best case = 0 msec;
    - Worst case = 9990.02=19.98 msec
    - Average case = 3000.02 = 6 msec

---

---

<!-- page: 105 -->
## Magnetic disk storage system

- Given:
    - Rotation speed = 7,200 rev/min=120 rev/sec = 8.33 msec/rev
    - Arm movement time = 0.02 msec to move to an adjacent track
    - On average, the read/write head must move about 300 tracks
    - Number of tracks/surface = 1,000
    - Number of sectors/track = 64
    - Number of bytes/sector = 1,024
- Latency
    - Best case = 0 msec;
    - Worst case = 8.33 msec
    - Average case = 4.17 msec

---

---

<!-- page: 106 -->
## Magnetic disk storage system

- Given:
    - Rotation speed = 7,200 rev/min=120 rev/sec = 8.33 msec/rev
    - Arm movement time = 0.02 msec to move to an adjacent track
    - On average, the read/write head must move about 300 tracks
    - Number of tracks/surface = 1,000
    - Number of sectors/track = 64
    - Number of bytes/sector = 1,024
- Transfer time
    - 1/64 8.33 msec = 4.17 msec

---

---

<!-- page: 107 -->
## Magnetic tape storage

![Hình trang 94](NMCNTT-3-NumeralSystems-and-DataStorage.assets/p0094_039.png)

---

---

