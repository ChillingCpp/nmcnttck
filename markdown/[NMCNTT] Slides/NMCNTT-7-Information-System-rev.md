---
title: "NMCNTT 7-Information-System_rev"
source: "[NMCNTT] Slides/NMCNTT 7-Information-System_rev.pdf"
type: pdf
pages: 42
---
# NMCNTT 7-Information-System_rev


<!-- page: 1 -->

![Hình trang 1](NMCNTT-7-Information-System-rev.assets/p0001_001.png)

---

<!-- page: 2 -->

## Content

  - Database fundamentals
  - What is an information system?
      - Business process
  - Information System Dept. – FIT – HCMUS

---

<!-- page: 3 -->

## Definition of database

![Hình trang 3](NMCNTT-7-Information-System-rev.assets/p0003_002.png)

  - Database system
      - A multidimensional data collection, internal links between its entries make the information accessible from a variety of perspectives
  - Flat file system
      - One-dimensional file storage system that presents its information from a single point of view

![Hình trang 3](NMCNTT-7-Information-System-rev.assets/p0003_003.png)

*From Brookshear, 2015*

---

<!-- page: 4 -->

## Schemas

  - Schema
      - A description of the structure of an entire database, used by database software to maintain the database
  - Subschema
      - A description of only that portion of the database pertinent to a particular user’s needs, used to prevent sensitive data from being accessed by unauthorized personnel

---

<!-- page: 5 -->

## Database management systems

  - Database Management System (DBMS)
      - A software layer that manipulates a database in response to requests from applications
  - Distributed database
      - A database stored on multiple machines
  - Data independence
      - The ability to change the organization of a database without changing the application software that uses it

---

<!-- page: 6 -->

## The conceptual layers of a database

## implementation

![Hình trang 6](NMCNTT-7-Information-System-rev.assets/p0006_004.png)

*From Brookshear, 2015*

---

<!-- page: 7 -->

## Database models

  - A conceptual view of a database
      - Relational model
      - Object-oriented model
      - Hierarchical model
  - Relational model is the most popular model

---

<!-- page: 8 -->

## Relational database model

  - The database is a collection of tables of information
  - Each table is called a relation
  - Each column in the table records an

**attribute**

  - A row in the table is called a tuple

---

<!-- page: 9 -->

## Example of a relation

  - A relation containing employee information

![Hình trang 9](NMCNTT-7-Information-System-rev.assets/p0009_005.png)

*From Brookshear, 2015*

---

<!-- page: 10 -->

## Relational design issues

  - Avoid multiple concepts within one relation
      - Can lead to redundant data
      - Deleting a tuple could also delete necessary but unrelated information

![Hình trang 10](NMCNTT-7-Information-System-rev.assets/p0010_006.png)

*From Brookshear, 2015*

---

<!-- page: 11 -->

## Improving a Relational Design

  - Decomposition
      - Dividing the columns of a relation into two or more relations, duplicating those columns necessary to maintain relationships
      - Lossless or nonloss decomposition: A “correct” decomposition that does not lose any information

---

<!-- page: 12 -->

## Relational Operations

  - Select: Choose rows
  - Project: Choose columns
  - Join: Assemble information from two or more relations

---

<!-- page: 13 -->

## The SELECT operation

![Hình trang 13](NMCNTT-7-Information-System-rev.assets/p0013_007.png)

*From Brookshear, 2015*

---

<!-- page: 14 -->

## The PROJECT operation

![Hình trang 14](NMCNTT-7-Information-System-rev.assets/p0014_008.png)

*From Brookshear, 2015*

---

<!-- page: 15 -->

## The JOIN operation

![Hình trang 15](NMCNTT-7-Information-System-rev.assets/p0015_009.png)

![Hình trang 15](NMCNTT-7-Information-System-rev.assets/p0015_010.png)

*From Brookshear, 2015*

---

<!-- page: 16 -->

## Structured Query Language (SQL)

  - Operations to manipulate tuples
      - SELECT EmplId, Dept FROM Assignment, Job WHERE Assignment.JobId = Job.JobId AND Assignment.TermData = '*';
      - INSERT INTO Employee VALUES ('43212', 'Sue A. Burt', '33 Fair St.', '444661111’);
      - DELETE FROM Employee WHERE Name = 'G. Jerry Smith';
      - UPDATE Employee SET Address = '1812 Napoleon Ave.' WHERE Name = 'Joe E. Baker';

---

<!-- page: 17 -->

## Object-oriented databases

  - A database constructed by applying the object-oriented paradigm

![Hình trang 17](NMCNTT-7-Information-System-rev.assets/p0017_011.png)

      - Each entity stored as a persistent object
      - Relationships indicated by links between objects
      - DBMS maintains interobject links

*From Brookshear, 2015*

---

<!-- page: 18 -->

## Advantages of object-oriented

## databases

  - Matches design paradigm of objectoriented applications
  - Can store intelligent entities
      - Intelligence is inside the methods of the object
  - Can handle exotic data types
      - Eg. a multimedia data item is often composed of several attributes (audio, video, graphics, descriptions), OO design concept can encapsulate them into one data object

---

<!-- page: 19 -->

## Maintaining database integrity

  - Transaction: A sequence of operations that must all happen together
      - Eg. transferring money between bank accounts
  - Transaction log: A non-volatile record of each transaction’s activities, built before the transaction is allowed to execute
      - Commit point: The point at which a transaction has been recorded in the log
      - Roll-back: The process of undoing a transaction

---

<!-- page: 20 -->

## Maintaining database integrity

  - Simultaneous access problems
      - Incorrect summary problem
      - Lost update problem
  - Locking = preventing others from accessing data being used by a transaction
      - Shared lock: used when reading data
      - Exclusive lock: used when altering data

---

<!-- page: 21 -->

## File structure for databases

  - The structure of a simple employee file can be implemented as a text file

![Hình trang 21](NMCNTT-7-Information-System-rev.assets/p0021_012.png)

*From Brookshear, 2015*

---

<!-- page: 22 -->

## Sequential files

  - A file whose contents can only be read in order
      - Reader must be able to detect end-of-file (EOF)
      - Data can be stored in logical records, sorted by a key field
      - Greatly increases the speed of batch updates

---

<!-- page: 23 -->

## Index files

  - An index is a list of (key, location) pairs
      - Sorted by key values
      - Location = where the record is stored
  - An index file is for fast access to items in a file
  - Open of an indexed file

![Hình trang 23](NMCNTT-7-Information-System-rev.assets/p0023_013.png)

*From Brookshear, 2015*

---

<!-- page: 24 -->

## Hash files

  - Another technique for fast accessing of a file is called hashing
      - Each record has a key field
      - The storage space is divided into buckets
      - A hash function computes a bucket number for each key value
      - Each record is stored in the bucket corresponding to the hash of its key

---

<!-- page: 25 -->

## Hashing example

  - Hashing the key field value 25X3Z to one of 41 buckets

![Hình trang 25](NMCNTT-7-Information-System-rev.assets/p0025_014.png)

*From Brookshear, 2015*

---

<!-- page: 26 -->

## Collisions in hashing

  - Collision happens if two keys hash to the same bucket
      - Major problem when table is over 75% full
      - Solution: increase number of buckets and rehash all data

![Hình trang 26](NMCNTT-7-Information-System-rev.assets/p0026_015.png)

*From Brookshear, 2015*

---

<!-- page: 27 -->

## Social impact of database

**technology**

  - Problems
      - Massive amounts of personal data are being collected
      - Often without knowledge or meaningful consent of affected people
      - Data merging produces new, more invasive information
      - Errors are widely disseminated and hard to correct
  - Remedies
      - Existing legal remedies often difficult to apply
      - Negative publicity may be more effective

---

<!-- page: 28 -->

## What is an information system?

A set of interrelated ***components*** that

*collect/retrieve, process, store and distribute* ***information***

to *support decision making and control* in an organization

![Hình trang 28](NMCNTT-7-Information-System-rev.assets/p0028_016.png)

*From ibmims*

---

<!-- page: 29 -->

## Concepts

    - Information vs. Data
    - Business process (quy trình nghiệp vụ)
    - Information system development process
    - Information system development tools

---

<!-- page: 30 -->

## Information vs. data

    - Data are streams of raw facts
    - Information is data shaped into meaningful form

![Hình trang 30](NMCNTT-7-Information-System-rev.assets/p0030_017.png)

*From Laudon, 2016*

---

<!-- page: 31 -->

## What is a business process?

    - The manner in which work is organized, coordinated, and focused to produce a valuable product/service
    - The collection of activities required to produce a product/service
      - Supported by flows of material, information, and knowledge among the participants

---

<!-- page: 32 -->

## Example of a business process

    - The order fulfillment process

![Hình trang 32](NMCNTT-7-Information-System-rev.assets/p0032_018.png)

*From Laudon, 2016*

---

<!-- page: 33 -->

## Information system development

## process

    - Similar to software development process
      - Information systems are expressed through application software
    - Specially focus to the end-user factor
      - End-user: a person who performs tasks of a business process

---

<!-- page: 34 -->

## Information system development

## tools

    - Tools support following stages
      - Requirement collection and analysis
      - Business process analysis
      - Data analysis
      - Information system analysis and design
      - Testing
      - Deployment
      - Maintenance

---

<!-- page: 35 -->

![Hình trang 35](NMCNTT-7-Information-System-rev.assets/p0035_019.jpeg)

## Bộ Môn HTTT

    - Room I84 – Phone 38354266 (804)
    - Head: Dr. Pham Nguyen Cuong
    - Vice head: Dr. Nguyen Tran Minh Thu

---

<!-- page: 36 -->

## Educational objectives

    - Be able to analyze, evaluate, design,

***implement and operate*** projects of information system

    - Be able to utilize and self-study Information System development tools *(analysis and* *design, software development via network /* *distributed / mobile environment)*
    - Have self-development skills, do research of technologies, methodologies, new processes in Information System area

---

<!-- page: 37 -->

![Trang 37](NMCNTT-7-Information-System-rev.assets/p0037_page.jpg)

---

<!-- page: 38 -->

## Courses

![Hình trang 38](NMCNTT-7-Information-System-rev.assets/p0038_020.png)

Database Management

Database Management

Advanced

Advanced

Database

Database

System

System

![Hình trang 38](NMCNTT-7-Information-System-rev.assets/p0038_021.png)

Security issues in information

Security issues in information

      - Identify the content of IS
      - Design IS and database
      - Store database
      - Exploit IS systems systems

![Hình trang 38](NMCNTT-7-Information-System-rev.assets/p0038_022.png)

![Hình trang 38](NMCNTT-7-Information-System-rev.assets/p0038_023.png)

Selected topics on

Selected topics on

Distributed Application

Distributed Application

DBMS

DBMS

---

<!-- page: 39 -->

## Courses (cont.)

![Hình trang 39](NMCNTT-7-Information-System-rev.assets/p0039_024.png)

![Hình trang 39](NMCNTT-7-Information-System-rev.assets/p0039_025.png)

IS Analysis

IS Analysis

![Hình trang 39](NMCNTT-7-Information-System-rev.assets/p0039_026.png)

Introduction to

Introduction to

& Design

& Design

Electronic Commerce

Electronic Commerce

Enterprise Management

Enterprise Management

![Hình trang 39](NMCNTT-7-Information-System-rev.assets/p0039_027.png)

![Hình trang 39](NMCNTT-7-Information-System-rev.assets/p0039_028.png)

Information

Information

![Hình trang 39](NMCNTT-7-Information-System-rev.assets/p0039_029.png)

Data Visualization

Data Visualization

      - Business process analysis
      - Business process design
      - Requirements of usability
      - Business process analysis
      - Business process design
      - Requirements of usability Systems Development Systems Development

![Hình trang 39](NMCNTT-7-Information-System-rev.assets/p0039_030.png)

Human Computer Interaction

Human Computer Interaction

Elective courses of

Elective courses of

![Hình trang 39](NMCNTT-7-Information-System-rev.assets/p0039_031.png)

IS for Business

IS for Business

Intelligence

Intelligence

SE Dept.

SE Dept.

---

<!-- page: 40 -->

# Career orientation

  - SE dept. vs. IS dept.

Analysis

Design

Implementation

Test

    - Business

**Analyst**

      - Technical

**Architect**

      - Developer
      - Tester

**Database** **Specialist**

**Database**

**Admin** **IS Specialist**

**Tester in IS**

**Team Leader**

**Project Manager for IS projects**

**Consultant in IS & Database**

---

<!-- page: 41 -->

## Research

  - Smart services for business & education
  - Sematic web, knowledge management
  - Internet of things, mobile database
  - Artificial intelligent based on modern IS
  - Information retrieve model
  - Cross-language model
  - Text mining
  - Big data analytics

---

<!-- page: 42 -->

![Hình trang 42](NMCNTT-7-Information-System-rev.assets/p0042_032.png)

![Hình trang 42](NMCNTT-7-Information-System-rev.assets/p0042_033.jpeg)

---