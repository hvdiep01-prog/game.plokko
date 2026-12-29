# Puzzly: hướng dẫn cho Claude

Game xếp khối nằm gọn trong một file:
- `index.html`: HTML, CSS, JS thuần. File xuống dòng kiểu CRLF, sửa bằng cách giữ nguyên CRLF.
- `sw.js`: để chơi offline.
- `manifest.webmanifest`.

Người dùng viết tiếng Việt, nên trả lời bằng tiếng Việt.

## Luôn làm nét

Áp dụng cho mọi thay đổi về hình ảnh: khối, thế giới, chủ đề, nút, chữ, hiệu ứng, hình nền. Hình phải sắc nét như Block Blast trên điện thoại.

1. **Mép khối sắc.** Mỗi khối có viền tối gọn, không nhòe, ví dụ `box-shadow: 0 0 0 1px color-mix(in srgb, var(--c), #000 58%)`. Không dùng quầng mờ quanh khối như `0 0 2px …` hay `0 1px 2px …`.
2. **Bóng cạnh sắc** (blur 0). Khối ở khay dùng `filter: drop-shadow(4px 4px 0 #0000004d)`. Chỉ phần ánh sáng có chủ ý mới được mềm: đèn lồng phát sáng, hào quang của hiệu ứng.
3. **Họa tiết trên khối đủ đậm.** Áp dụng cho vân gỗ, chấm, nét khắc, vết rạn, hoa văn:
   - nét tối đậm ít nhất khoảng 35% (`#……59`);
   - nét sáng ít nhất khoảng 25% (`#……40`).
   Nhạt hơn thì trên điện thoại sẽ thành lờ mờ.
4. **Mặt vát rõ.** Các mặt sáng và tối của khối phải chênh nhau đủ. Với khối Mặc định: `--bv1` ≥ 48%, `--bv3` ≥ 38%.
5. **Màu tươi, không đục.**
   - Pha màu khối với nâu, xám hay đen không quá khoảng 20%.
   - Khối phải tương phản rõ với bàn và với nền, kể cả ở khay.
6. **Hình nền vector.** Vẽ bằng SVG hoặc CSS. Nếu phải dùng ảnh bitmap thì ảnh phải đủ độ phân giải cho màn 3x, không phóng to ảnh nhỏ.
7. **Giữ khớp điểm ảnh.**
   - `fit()` làm tròn tỉ lệ để mỗi ô bàn là một số nguyên điểm ảnh thật (`--u` là 1 điểm ảnh thật).
   - Vị trí bàn cũng được làm tròn.
   - Không thêm `transform` hoặc `scale` lẻ làm mép khối rơi vào giữa hai điểm ảnh.
8. **Kiểm tra trước khi xong.**
   - Chụp màn hình bằng Playwright ở 390×844 với `deviceScaleFactor: 3`, như iPhone.
   - Phóng to vùng khối và so với bản trước: độ nét phải bằng hoặc hơn.

## Các quy tắc khác của người dùng

- Không làm nền động (nền chuyển động) ở bất kỳ chủ đề hay thế giới nào.
- Nền thế giới dùng một màu từ trên xuống dưới. Hạn chế nền hoà trộn màu trên khác màu dưới.
- Không để nền tối phía sau khối đã đặt. Ô có khối phải cùng màu với ô trống của bảng.
  - Khối không phủ kín ô thì thêm tên thế giới vào danh sách `body:is([data-world=…])` có `#board .cell:not(:empty)::before` trong `index.html`.
  - Khối đang cầm có bóng cạnh sắc, không có quầng tối.
- Hướng dẫn chơi lần đầu (`TUT_ON`) để tắt cho đến khi người dùng bảo bật.
