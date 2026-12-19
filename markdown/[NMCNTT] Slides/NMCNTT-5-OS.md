---
title: "NMCNTT 5-OS"
source: "[NMCNTT] Slides/NMCNTT 5-OS.pdf"
type: pdf
pages: 39
---
# NMCNTT 5-OS


<!-- page: 1 -->

![Hình trang 1](NMCNTT-5-OS.assets/p0001_001.png)

---

<!-- page: 2 -->

## Nội dung

- Lịch sử hệ điều hành
- Kiến trúc hệ điều hành
- Bảo mật

---

<!-- page: 3 -->

### LỊCH SỬ PHÁT TRIỂN

### HỆ ĐIỀU HÀNH

---

<!-- page: 4 -->

## Lịch sử phát triển

- Không có hệ điều hành (trước 1950’s)
    - Máy tính chạy 1 chương trình dưới quyền điều khiển trực tiếp
- Hệ thống xử lý theo lô (1950-1960)
    - Batch processing systems
- Hệ thống đa nhiệm (1960-1970)
    - Multi-tasking systems
- Hệ thống chia sẻ thời gian (1970-nay)
    - Time-sharing systems

---

<!-- page: 5 -->

## Lịch sử phát triển

- Không có hệ điều hành (trước 1950’s)
- Hệ thống xử lý theo lô (1950-1960)
    - HĐH đưa các chương trình của người dùng vào hàng đợi các công việc theo cách thức First-in- First-out (FIFO)
    - HĐH chọn 1 công việc tại 1 thời điểm để chạy trên máy tính cho đến khi nó kết thúc, sau đó chọn công việc kế tiếp
- Hệ thống đa nhiệm (1960-1970)
- Hệ thống chia sẻ thời gian (1970-nay)

---

<!-- page: 6 -->

## Hệ thống theo lô

![Hình trang 6](NMCNTT-5-OS.assets/p0006_002.jpeg)

---

<!-- page: 7 -->

## Xử lý có tương tác

![Hình trang 7](NMCNTT-5-OS.assets/p0007_003.png)

---

<!-- page: 8 -->

## Lịch sử phát triển

- Không có hệ điều hành (trước 1950’s)
- Hệ thống xử lý theo lô (1950-1960)
- Hệ thống đa nhiệm (1960-1970)
    - HĐH sắp xếp các chương trình trong bộ nhớ tại 1 thời điểm
    - HĐH chạy 1 chương trình cho đến khi nó thực hiện I/O, sau đó chọn chương trình khác để chạy
    - Khi chương trình đầu tiên kết thúc nhiệm vụ I/O, nó sẽ đợi chương trình thứ 2 kết thúc hoặc cố gắng thực hiện nhiệm vụ I/O trước khi bắt đầu lần nữa
- Hệ thống chia sẻ thời gian (1970-nay)

---

<!-- page: 9 -->

## Hệ thống đa nhiệm

P1

Run Wait Run Wait

Run Run Wait Wait

Wait

P2

P3

Wait

Run Run Wait Wait

P1, P2, P3

Run Run Run Run Run Run Wait Wait

---

<!-- page: 10 -->

## Hệ thống đa nhiệm

![Hình trang 10](NMCNTT-5-OS.assets/p0010_004.png)

*Source: CS 446/646: Principles of Operating Systems, University Nevada*

---

<!-- page: 11 -->

## Lịch sử phát triển

- Không có hệ điều hành (trước 1950’s)
- Hệ thống xử lý theo lô (1950-1960)
- Hệ thống đa nhiệm (1960-1970)
- Hệ thống chia sẻ thời gian (1970-nay)
    - HĐH chia thời gian tính toán của CPU thành nhiều khoảng (time slices)
    - Mỗi chương trình gia nhập vào hàng đợi để chạy trong 1 khoảng tại 1 thời điểm
    - Vào cuối khoảng, chương trình được tạm dừng, chương trình khác được chọn để thực thi

---

<!-- page: 12 -->

## Hệ thống chia sẻ thời gian

P1

P2

P3

Normal Time interval

P1 Completed

I/O Started by P1

---

<!-- page: 13 -->

![Hình trang 13](NMCNTT-5-OS.assets/p0013_005.png)

---

<!-- page: 14 -->

## Phân loại phần mềm

- Phần mềm ứng dụng (application software)
    - Thực hiện các nhiệm vụ cụ thể của người dùng
- Phần mềm hệ thống (system software)
    - Thực hiện nhiệm vụ điều khiển máy tính
- Phần mềm tầng giữa (middleware)
    - Kết nối các thành phần phần mềm hoặc các ứng dụng với nhau

---

<!-- page: 15 -->

## Phân loại phần mềm

![Hình trang 15](NMCNTT-5-OS.assets/p0015_006.jpeg)

---

<!-- page: 16 -->

## Hệ điều hành là gì

- Các chức năng chính
    - Lập lịch các chương trình để thực thi
    - Quản lý bộ nhớ chính
    - Lưu trữ và truy xuất tập tin
    - Cung cấp giao diện I/O của thiết bị cho chương trình
- Ngày nay, môi trường phát triển chương

*trình* phụ thuộc chặt chẽ vào HĐH

    - Thư viện, trình biên dịch, trình liên kết, công cụ gỡ rối

---

<!-- page: 17 -->

## Thành phần

- Vỏ (shell)
    - Là giao diện giữa người dùng và nhân
    - Text-based và Window-based shells
      - Giao diện dòng lệnh (command line interface)
      - Giao diện đồ họa (graphical user interface – GUI)
    - Không là thành phần quan trọng, có thể thay thế
- Nhân (kernel)
    - Là thành phần thực hiện những chức năng cơ bản cần thiết
      - Quản lý tập tin và bộ nhớ
      - Điều khiển phần cứng (device drivers)
      - Lập lịch và điều phối (scheduler, dispatcher)

---

<!-- page: 18 -->

## Phân loại phần mềm

![Hình trang 18](NMCNTT-5-OS.assets/p0018_007.jpeg)

---

<!-- page: 19 -->

## Batch vs. Interactive

- Có 2 cách để xử lý nhiệm vụ
    - Xử lý theo lô (batch processing)
      - Người dùng yêu cầu 1 giao diện (shell) chạy 1 loại chương trình đặc biệt gọi là “kịch bản” (script) để thực thi 1 chuỗi các lệnh
    - Xử lý tương tác (interactive processing)
      - Người dùng sử dụng bàn phím, chuột… để ra lệnh cho giao diện (shell) và nhập dữ liệu vào máy tính

---

<!-- page: 20 -->

## Sơ đồ bộ nhớ trong máy tính

- Các máy tính có nhiều chương trình chạy trong bộ nhớ đồng thời dưới sự kiểm soát của HĐH

![Hình trang 20](NMCNTT-5-OS.assets/p0020_008.png)

---

<!-- page: 21 -->

## Bootstrapping

- Bắt đầu thôi (getting it started)
- Chương trình khởi động hệ thống và HĐH (boot loader)
    - Chương trình được lập trình sẳn và được đặt trong ROM (non-volatile read-only memory )
    - Chức năng
      - Chạy CPU khi có điện
      - Đưa HĐH từ bộ nhớ phụ sang bộ nhớ chính
      - Chuyển quyền kiểm soát cho HĐH

---

<!-- page: 22 -->

## Quá trình khởi động

![Hình trang 22](NMCNTT-5-OS.assets/p0022_009.jpeg)

---

<!-- page: 23 -->

## Tiến trình (process)

- Tiến trình là các hoạt động thực thi một chương trình
- Trạng thái của tiến trình (process state) là trạng thái hiện hành của các hoạt động
    - Bộ đếm chương trình
    - Thanh ghi mục đích chung
    - Một phần bộ nhớ chính có liên quan
- Quản lý tiến trình
    - Bộ lập lịch (scheduler)
    - Bộ điều phối (dispatcher)

---

<!-- page: 24 -->

## Bộ lập lịch (scheduler)

- Bộ lập lịch duy trì 1 bảng (table) các tiến trình trong HĐH
    - Khi người dùng chạy 1 chương trình, bộ lập lịch tạo mới 1 dòng trong bảng tiến trình
    - Nếu 1 tiến trình không thể tiếp tục thực hiện vì 1 lý do nào đó, tiến trình sẽ được đưa vào vùng chờ
    - Nếu 1 tiến trình hoàn tất, bộ lập lịch sẽ xóa dòng ra khỏi bảng tiến trình

---

<!-- page: 25 -->

## Bộ điều phối (dispatcher)

- Bộ điều phối là thành phần hạt nhân giao nhiệm vụ cho CPU thực thi 1 tiến trình đã sẳn sàng
    - Kiểm soát việc phân bổ thời gian (time slices)
- Bộ điều phối có được CPU bằng cách
    - Các nhiệm vụ mất CPU để thực hiện ngắt (preemptive)
    - Các nhiệm vụ từ bỏ CPU tự nguyện (cooperative )

---

<!-- page: 26 -->

## Đa nhiệm preemptive

![Hình trang 26](NMCNTT-5-OS.assets/p0026_010.png)

---

<!-- page: 27 -->

## Đa nhiệm cooperative

![Hình trang 27](NMCNTT-5-OS.assets/p0027_011.png)

---

<!-- page: 28 -->

## Time sharing

- Là một loại đa nhiệm preemptive
    - Mỗi tiến trình có được CPU trong 1 khoản thời gian ngắn (vài chục mili giây)

![Hình trang 28](NMCNTT-5-OS.assets/p0028_012.png)

---

<!-- page: 29 -->

## Quản lý tập tin

- Kiểm soát việc lưu trữ của máy tính
    - Tập tin (file): đơn vị luận lý trong hệ thống tính toán đùng để lưu trữ 1 tập dữ liệu
    - Hệ thống tập tin (file system): cách dữ liệu được cấu trúc trên thiết bị lưu trữ
      - Ví dụ: FAT, FAT32, NTFS…
- Gom nhóm tập tin
    - Thư mục (directory hoặc folder)
      - Chứa tập hợp các tập tin hoặc các thư mục con

*(subdirectory)* do người dùng tạo ra

    - Đường dẫn thư mục (directory path)
      - Chuỗi các thư mục trong các thư mục

---

<!-- page: 30 -->

## Quản lý bộ nhớ

- Bộ nhớ chính phải được tổ chức tốt khi các tiến trình chạy đồng thời

![Hình trang 30](NMCNTT-5-OS.assets/p0030_013.png)

---

<!-- page: 31 -->

## Quản lý bộ nhớ

- Cấp phát (phân bổ) không gian trong bộ nhớ chính cho các tiến trình thực thi
- Quản lý bộ nhớ ảo để tổng không gian vùng nhớ của các tiến trình đang hoạt động có thể lớn hơn không gian của bộ nhớ chính
    - Ảnh của tiến trình (process images) được giữ trong bộ nhớ phụ
    - Ảnh này được đưa vào bộ nhớ chính khi có yêu cầu thực thi
      - Kỹ thuật này gọi là phân trang (paging)

---

<!-- page: 32 -->

## Bộ nhớ ảo

- Không gian bộ nhớ ảo được tạo ra bởi việc xáo trộn các *đơn vị dữ liệu* giữa bộ nhớ chính và bộ nhớ phụ
    - Phân đoạn (segment)
    - Trang (page)

![Hình trang 32](NMCNTT-5-OS.assets/p0032_014.png)

---

<!-- page: 33 -->

## Xử lý tranh chấp tài nguyên

- Semaphore
    - Là một biến cho biết một tài nguyên đang được sử dụng
- Miền găng (critical region)
    - Một nhóm các lệnh nên được thực thi bởi 1 tiến trình tại 1 thời điểm
    - LoạI trừ lẫn nhau (mutual exclusion)

---

<!-- page: 34 -->

## Khóa chết (deadlock)

- Hai tiến trình ngăn chặn lẫn nhau, không ai tiếp tục thực hiện được
- Điều kiện xảy ra deadlock
    - Cạnh tranh các nguồn tài nguyên không được chia sẻ
    - Có ít nhất 1 tài nguyên được yêu cầu bởi cả 2 tiến trình
    - Một tài nguyên đã phân bổ không thể lấy lại được

---

<!-- page: 35 -->

## Khóa chết (deadlock)

![Hình trang 35](NMCNTT-5-OS.assets/p0035_015.png)

---

<!-- page: 36 -->

![Hình trang 36](NMCNTT-5-OS.assets/p0013_005.png)

---

<!-- page: 37 -->

## Tấn công bên ngoài

- Hầu hết các máy tính được bảo vệ bởi hệ thống đăng nhập
- Vấn đề
    - Mật khẩu không bảo mật (password cracker, network sniffer, Trojan Horse login)
    - Phần mềm nghe lén (spyware, sniffing software)
- Biện pháp
    - Phần mềm kiểm tra (auditing software)
      - Chương trình giám sát hoạt động của máy tính và báo cáo những gì bất thường cho quản trị viên

---

<!-- page: 38 -->

## Tấn công bên trong

- Thực thi thay đổi dữ liệu không thuộc quyền hạn
- Máy tính cần hỗ trợ ít nhất 2 mức đặc quyền cho
    - Chương trình bình thường
    - Chương trình của nhân HĐH (kernel)
- kiểm soát các hoạt động của tiến trình thông qua các chế độ đặc quyền

---

<!-- page: 39 -->

![Hình trang 39](NMCNTT-5-OS.assets/p0013_005.png)

![Hình trang 39](NMCNTT-5-OS.assets/p0039_016.jpeg)

---