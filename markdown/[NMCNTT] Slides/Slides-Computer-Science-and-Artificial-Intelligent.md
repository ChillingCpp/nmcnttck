---
title: "[Slides] Computer Science and Artificial Intelligent"
source: "[NMCNTT] Slides/[Slides] Computer Science and Artificial Intelligent.pdf"
type: pdf
pages: 63
---
# [Slides] Computer Science and Artificial Intelligent


<!-- page: 1 -->

![Hình trang 1](Slides-Computer-Science-and-Artificial-Intelligent.assets/p0001_001.jpeg)

### Computer Science and

### Artificial Intelligence

---

<!-- page: 2 -->

## Content

  - Intelligence and Machines
  - Perception
  - Reasoning
  - Additional Areas of Research
  - Artificial Neural Networks
  - Robotics
  - Considering the Consequences
  - About Computer Science Department

---

<!-- page: 3 -->

## What is AI?

  - Artificial intelligence is the field of computer science that seeks to build autonomous machines
      - machines that can carry out complex tasks without human intervention.
      - machines be able to perceive and reason.
  - The field of artificial intelligence is quite large and merges with other subjects such as psychology, neurology, mathematics, linguistics, and electrical and mechanical engineering.

---

<!-- page: 4 -->

## What is AI?

![Hình trang 4](Slides-Computer-Science-and-Artificial-Intelligent.assets/p0004_002.jpeg)

---

<!-- page: 5 -->

## Intelligent Agents

- Agent: A “device” that responds to stimuli from its environment
    - Sensors (microphones, cameras, range sensors, and air or soil sampling devices, …)
    - Actuators (wheels, legs, wings, grippers, and speech synthesizers,…)
- Much of the research in artificial intelligence can be viewed in the context of building agents that behave intelligently

![Hình trang 5](Slides-Computer-Science-and-Artificial-Intelligent.assets/p0005_003.png)

---

<!-- page: 6 -->

## Intelligent Agents

  - An agent as an individual machine such as a robot.
  - However, an agent may take other forms such as an autonomous airplane, a character in an interactive video game, or a process communicating with other processes over the Internet (perhaps as a client, a server, or a peer).

![Hình trang 6](Slides-Computer-Science-and-Artificial-Intelligent.assets/p0006_004.jpeg)

Unmanned aerial vehicle

---

<!-- page: 7 -->

## Levels of Intelligent Behavior

- Reflex: actions are predetermined responses to the input data
- More intelligent behavior requires knowledge of the environment and involves such activities as:
    - Goal seeking (such as winning a game of chess or maneuvering through a crowded passageway)
    - Learning (an agent’s responses improve over time)

---

<!-- page: 8 -->

## The eight-puzzle in its solved

## configuration

![Hình trang 8](Slides-Computer-Science-and-Artificial-Intelligent.assets/p0008_005.png)

---

<!-- page: 9 -->

## Our puzzle-solving machine

![Hình trang 9](Slides-Computer-Science-and-Artificial-Intelligent.assets/p0009_006.jpeg)

---

<!-- page: 10 -->

## Approaches to Research in

## Artificial Intelligence

- Engineering track: develop systems that exhibit intelligent behavior.
    - Performance oriented (produce a product that meets certain performance goals)
- Theoretical track: develop a computational understanding of animal— especially human—intelligence.
    - Simulation oriented (expand our understanding of intelligence)

---

<!-- page: 11 -->

## Turing Test

  - Turing test (proposed by Alan Turing in 1950) has served as a benchmark in measuring progress in the field of artificial intelligence.

![Hình trang 11](Slides-Computer-Science-and-Artificial-Intelligent.assets/p0011_007.jpeg)

https://www.youtube.com/watch?v=3wLqsRLvV-c

---

<!-- page: 12 -->

## Turing Test

- Test setup: Human interrogator communicates with test subject by typewriter.
- Test: Can the human interrogator distinguish whether the test subject is human or machine?

![Hình trang 12](Slides-Computer-Science-and-Artificial-Intelligent.assets/p0012_008.png)

---

<!-- page: 13 -->

## Content

  - Intelligence and Machines
  - Perception
  - Reasoning
  - Additional Areas of Research
  - Artificial Neural Networks
  - Robotics
  - Considering the Consequences
  - About Computer Science Department

---

<!-- page: 14 -->

## Perception

  - To respond intelligently to the input from its sensors, an agent must be able to understand that input (perceive).
  - Two areas of research in perception that have proven to be especially challenging:
      - understanding images and language.

![Hình trang 14](Slides-Computer-Science-and-Artificial-Intelligent.assets/p0014_009.jpeg)

---

<!-- page: 15 -->

## Techniques for Understanding

**Images**

- Template matching
- Image processing (identifying characteristics of the image)
    - edge enhancement
    - region finding
    - smoothing
- Image analysis (the process of understanding

![Hình trang 15](Slides-Computer-Science-and-Artificial-Intelligent.assets/p0015_010.png)

what these characteristics mean)

---

<!-- page: 16 -->

## Language Processing

![Hình trang 16](Slides-Computer-Science-and-Artificial-Intelligent.assets/p0016_011.jpeg)

- Syntactic Analysis
- Semantic Analysis
- Contextual Analysis 0-16

---

<!-- page: 17 -->

![Hình trang 17](Slides-Computer-Science-and-Artificial-Intelligent.assets/p0017_012.jpeg)

![Hình trang 17](Slides-Computer-Science-and-Artificial-Intelligent.assets/p0017_013.jpeg)

---

<!-- page: 18 -->

## Content

  - Intelligence and Machines
  - Perception
  - Reasoning
  - Additional Areas of Research
  - Artificial Neural Networks
  - Robotics
  - Considering the Consequences
  - About Computer Science Department

---

<!-- page: 19 -->

## Reasoning

  - Reasoning is the act of deriving a conclusion from certain premises using a given methodology.
  - Reasoning is a process of thinking.
  - Reasoning is logically arguing.
  - Reasoning is drawing inference.
  - It must figure out what it needs to know from what it already knows

---

<!-- page: 20 -->

## Reasoning Example

If we know:

*Robins are birds*, and *All birds have wings* Then if we ask:

*Do robins have wings?* To answer this question - some reasoning

must go.

---

<!-- page: 21 -->

## Uncertainty in Reasoning

  - The world is an uncertain place; often the Knowledge is imperfect (Incomplete, Inconsistent, Changing) which causes uncertainty.
      - Therefore reasoning must be able to operate under uncertainty.
  - AI systems must have ability to reason under conditions of uncertainty.

---

<!-- page: 22 -->

## Reasoning under uncertainty

  - Many reasoning systems provide capabilities for reasoning under uncertainty.
  - This is important when building situated reasoning agents which must deal with uncertain representations of the world.

![Hình trang 22](Slides-Computer-Science-and-Artificial-Intelligent.assets/p0022_014.png)

---

<!-- page: 23 -->

## Reasoning Systems

  - Production systems
  - Theorem provers
  - Deductive retrieval systems
  - Semantic networks
  - …

---

<!-- page: 24 -->

## Production Systems

1. Collection of states
    - Start (or initial) state
    - Goal state (or states) 2. Collection of productions: rules or moves
    - A production is an operation that can be performed in the application environment to move from one state to another
    - Each production may have preconditions 3. Control system: decides which production to apply next

---

<!-- page: 25 -->

## Reasoning by Searching

- State Graph: All states and productions
- Search Tree: A record of state transitions explored while searching for a goal state
    - Breadth-first search
    - Depth-first search

---

<!-- page: 26 -->

## A small portion of the eight-

## puzzle’s state graph

![Hình trang 26](Slides-Computer-Science-and-Artificial-Intelligent.assets/p0026_015.png)

---

<!-- page: 27 -->

## Deductive reasoning in the context

## of a production system

![Hình trang 27](Slides-Computer-Science-and-Artificial-Intelligent.assets/p0027_016.png)

---

<!-- page: 28 -->

## An unsolved eight-puzzle

![Hình trang 28](Slides-Computer-Science-and-Artificial-Intelligent.assets/p0028_017.jpeg)

---

<!-- page: 29 -->

## A sample search tree

![Hình trang 29](Slides-Computer-Science-and-Artificial-Intelligent.assets/p0029_018.png)

---

<!-- page: 30 -->

## Productions stacked for later

## execution

![Hình trang 30](Slides-Computer-Science-and-Artificial-Intelligent.assets/p0030_019.jpeg)

---

<!-- page: 31 -->

## Heuristic Strategies

- Heuristic: A “rule of thumb” for making decisions
- Requirements for good heuristics
    - Must be easier to compute than a complete solution
    - Must provide a reasonable estimate of proximity to a goal

---

<!-- page: 32 -->

## An unsolved eight-puzzle

![Hình trang 32](Slides-Computer-Science-and-Artificial-Intelligent.assets/p0032_020.png)

---

<!-- page: 33 -->

## The beginnings of heuristic

## search

![Hình trang 33](Slides-Computer-Science-and-Artificial-Intelligent.assets/p0033_021.png)

---

<!-- page: 34 -->

## The search tree after two passes

![Hình trang 34](Slides-Computer-Science-and-Artificial-Intelligent.assets/p0034_022.png)

---

<!-- page: 35 -->

## The search tree after three

## passes

![Hình trang 35](Slides-Computer-Science-and-Artificial-Intelligent.assets/p0035_023.png)

---

<!-- page: 36 -->

![Hình trang 36](Slides-Computer-Science-and-Artificial-Intelligent.assets/p0017_012.jpeg)

![Hình trang 36](Slides-Computer-Science-and-Artificial-Intelligent.assets/p0036_024.png)

---

<!-- page: 37 -->

## Content

  - Intelligence and Machines
  - Perception
  - Reasoning
  - Additional Areas of Research
  - Artificial Neural Networks
  - Robotics
  - Considering the Consequences
  - About Computer Science Department

---

<!-- page: 38 -->

## Handling Real-World Knowledge

- Representation and storage
- Accessing relevant information
    - Meta-Reasoning (reasoning about reasoning)
    - Closed-World Assumption
- Frame problem
    - Keeping stored knowledge up to date in a changing environment

---

<!-- page: 39 -->

## Learning

- Imitation
    - directly demonstrates the steps in a task and the computer simply records the steps.

![Hình trang 39](Slides-Computer-Science-and-Artificial-Intelligent.assets/p0039_025.jpeg)

---

<!-- page: 40 -->

## Learning

  - Supervised learning
      - Task of learning a function that maps an input to an output based on example input-output pairs.

![Hình trang 40](Slides-Computer-Science-and-Artificial-Intelligent.assets/p0040_026.png)

---

<!-- page: 41 -->

## Learning

  - Unsupervised Learning
      - learns from test data that has not been labeled, classified or categorized
      - Instead of responding to feedback, unsupervised learning identifies commonalities in the data and reacts based on the presence or absence of such commonalities in each new piece of data.

![Hình trang 41](Slides-Computer-Science-and-Artificial-Intelligent.assets/p0041_027.png)

---

<!-- page: 42 -->

## Learning

  - Reinforcement learning
      - refers to goal-oriented algorithms, which learn how to take actions in an environment so as to maximize some notion of cumulative reward.

![Hình trang 42](Slides-Computer-Science-and-Artificial-Intelligent.assets/p0042_028.png)

---

<!-- page: 43 -->

## Genetic Algorithms

  - There are some problems that are too complex to be solved such as:
      - execution exceeds available memory or
      - cannot be completed within a reasonable amount of time.
  - A solution can sometimes be discovered through an evolutionary process involving many generations of trial solutions.
      - This strategy is the foundation for what is called genetic algorithms.

---

<!-- page: 44 -->

## Genetic Algorithms

- Begins by generating a random pool of trial solutions:
    - Each solution is a chromosome
    - Each component of a chromosome is a gene
- Repeatedly generate new pools
    - Each new chromosome is an offspring of two parents from the previous pool
    - Probabilistic preference used to select parents
    - Each offspring is a combination of the parent’s genes

---

<!-- page: 45 -->

## Content

  - Intelligence and Machines
  - Perception
  - Reasoning
  - Additional Areas of Research
  - Artificial Neural Networks
  - Robotics
  - Considering the Consequences
  - About Computer Science Department

---

<!-- page: 46 -->

## Artificial Neural Networks

  - Many researchers are turning to approaches that leverage phenomena observed in nature.
      - One such approach is genetic algorithms presented in the previous section.
      - Another approach is the artificial neural network (human mind)

---

<!-- page: 47 -->

## Artificial Neural Networks

- Artificial Neuron
    - Each input is multiplied by a weighting factor.
    - Output is 1 if sum of weighted inputs exceeds the threshold value; 0 otherwise.
- Network is programmed by adjusting weights using feedback from examples.

---

<!-- page: 48 -->

## A neuron in a living biological

## system

![Hình trang 48](Slides-Computer-Science-and-Artificial-Intelligent.assets/p0048_029.png)

---

<!-- page: 49 -->

## The activities within a processing

## unit

![Hình trang 49](Slides-Computer-Science-and-Artificial-Intelligent.assets/p0049_030.png)

---

<!-- page: 50 -->

## A neural network with two

## different programs

![Hình trang 50](Slides-Computer-Science-and-Artificial-Intelligent.assets/p0050_031.png)

---

<!-- page: 51 -->

## Content

  - Intelligence and Machines
  - Perception
  - Reasoning
  - Additional Areas of Research
  - Artificial Neural Networks
  - Robotics
  - Considering the Consequences
  - About Computer Science Department

---

<!-- page: 52 -->

## Robotics

- Truly autonomous robots require progress in perception and reasoning.
- To interact with the world, robots need mechanisms to manipulate objects and to move about.
- In the early days of robotics, the field was closely allied with the development of manipulators, most often mechanical arms with elbows, wrists, and hands or tools.

---

<!-- page: 53 -->

## Robotics

  - Research dealt not only with how such devices could be maneuvered but also with how knowledge of their location and orientation could be maintained and applied.

![Hình trang 53](Slides-Computer-Science-and-Artificial-Intelligent.assets/p0053_032.jpeg)

---

<!-- page: 54 -->

## Evolutionary robotics

  - Evolutionary robotics (ER) is a methodology that uses evolutionary computation to develop controllers and/or hardware for autonomous robots.
      - Algorithms in ER frequently operate on populations of candidate controllers, initially selected from some distribution.
      - This population is then repeatedly modified according to a fitness function.

---

<!-- page: 55 -->

## Evolutionary robotics

![Hình trang 55](Slides-Computer-Science-and-Artificial-Intelligent.assets/p0055_033.jpeg)

---

<!-- page: 56 -->

## Evolutionary robotics

![Hình trang 56](Slides-Computer-Science-and-Artificial-Intelligent.assets/p0056_034.jpeg)

![Hình trang 56](Slides-Computer-Science-and-Artificial-Intelligent.assets/p0056_035.jpeg)

asimo

Tartan Racing

---

<!-- page: 57 -->

## Content

  - Intelligence and Machines
  - Perception
  - Reasoning
  - Additional Areas of Research
  - Artificial Neural Networks
  - Robotics
  - Considering the Consequences
  - About Computer Science Department

---

<!-- page: 58 -->

## Issues Raised by Artificial

## Intelligence

Discuss about:

- When should a computer’s decision be trusted over a human’s?
- If a computer can do a job better than a human, when should a human do the job anyway?
- What would be the social impact if computer “intelligence” surpasses that of many humans?

---

<!-- page: 59 -->

## Content

  - Intelligence and Machines
  - Perception
  - Reasoning
  - Additional Areas of Research
  - Artificial Neural Networks
  - Robotics
  - Considering the Consequences
  - About Computer Science Department

---

<!-- page: 60 -->

## Department of Computer Science

  - Since 2006
  - Room I81
  - Email: khmt@fit.hcmus.edu.vn
  - Head: Prof. Le Hoai Bac
  - Vice Head: Msc. Le Ngoc Thanh

![Hình trang 60](Slides-Computer-Science-and-Artificial-Intelligent.assets/p0060_036.jpeg)

---

<!-- page: 61 -->

## CS Educational Objectives

  - Provide students with knowledge in soft computing, data mining, biometrics, machine learning and pattern recognition, parallel programming, data hiding and some other field of computer science.
  - Researching skills

---

<!-- page: 62 -->

![Trang 62](Slides-Computer-Science-and-Artificial-Intelligent.assets/p0062_page.jpg)

---

<!-- page: 63 -->

![Hình trang 63](Slides-Computer-Science-and-Artificial-Intelligent.assets/p0017_012.jpeg)

![Hình trang 63](Slides-Computer-Science-and-Artificial-Intelligent.assets/p0063_037.jpeg)

---