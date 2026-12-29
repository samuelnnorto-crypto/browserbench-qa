# BrowserBench · Responsive regression lab

[Compare the builds](https://samuelnnorto-crypto.github.io/browserbench-qa/) · [Live check](https://samuelnnorto-crypto.github.io/browserbench-qa/#live) · [Read the field note](https://samuelnnorto-crypto.github.io/browserbench-qa/docs/field-note.html) · [中文说明](#中文说明)

A cable car checkout fits on a 375 px screen, yet part of the price disappears. The page has no horizontal scrollbar. Which edge should the test measure?

![BrowserBench compares a complete fare with the clipped total and highlights the affected region](docs/preview.png)

## Try the case

1. Select a **375 px** run. Switch between **Side by side**, **Wipe** and **Pixel diff**. Inspect the price against both the viewport and its nearest clipping container.
2. Open **Live check**. Try 375 px, then 450 px. Return to 375 px and switch to **Fixed**. The iframe runs the layout check again in your browser.
3. Use **Report** to take the [raw measurements](report/results.json) or the [standalone HTML report](https://samuelnnorto-crypto.github.io/browserbench-qa/report/report.html) with you.

The controlled fixture gives the label column a 238 px minimum. With a 303 px fare row there is too little room for the amount. Removing that minimum lets the label shrink. The [field note](docs/field-note.html) explains the CSS and the measurement with a short example.

## Recorded results

Playwright captured a baseline, a seeded regression and a corrected build in nine browser and viewport combinations. Each image is compared with a baseline from the same engine and viewport. The table shows the **375 × 555** results.

| Engine | Price beyond container | Changed pixels before fix | Changed pixels after fix |
| --- | ---: | ---: | ---: |
| Chromium | 56.94 px | 1,340 | 0 |
| Firefox | 56.95 px | 1,225 | 0 |
| WebKit | 56.94 px | 1,188 | 0 |

The 820 × 550 and 1280 × 575 cases passed throughout. One clipping defect produces two observations at phone width, one for each boundary. The fixed build passed all nine checks. A pixel counts when the largest absolute change in any RGB channel exceeds 15. The pass badges describe layout findings. The command-line check also tests the fixed image against its baseline.

## Reproduce locally

Open `index.html` directly to explore the recorded runs. Use Python 3.12 in a virtual environment to regenerate them. The following commands replace the generated files in `report/`.

```sh
python -m pip install -r requirements.txt
python -m playwright install chromium firefox webkit
python lab/run.py --check
python tests/test_capture.py
python tests/viewer.py
```

- [Capture runner](lab/run.py) serves a local site on loopback, waits for fonts and images, and records 27 screenshots at scale factor 1. [Pixel comparison](lab/compare.py) creates 18 masks. The viewer and [live check](lab/audit.js) share the same geometry rules.
- To test another **trusted local fixture**, mark visible targets with `data-bench="Price"`. Use `data-no-overlap="Price"` on a second marked element to flag an intersection. Implement `?build=baseline`, `?build=regression` and `?build=fixed` in your page. Store all its resources locally. A test command is `python lab/run.py --root ./my-site --page index.html --out ./my-report --check`.
- The runner checks viewport overflow and marked elements for clipping, visibility, specified overlaps and small controls. The 40 px control size is a project heuristic. It cannot find a target removed from the markup by name. These checks do not establish accessibility conformance or coverage on physical devices.
- System fonts, rendering backends and browser versions can shift pixel counts. For reproducible comparisons, regenerate all three builds in the same environment.

An independent example with a fictional checkout and original vector artwork. Built and documented with Codex assistance. Plus Jakarta Sans and IBM Plex Mono are bundled locally with OFL notices in [assets](assets/).

---

## 中文说明

[打开中文版](https://samuelnnorto-crypto.github.io/browserbench-qa/?lang=zh) · [实时检查](https://samuelnnorto-crypto.github.io/browserbench-qa/?lang=zh#live) · [英文复现手记](https://samuelnnorto-crypto.github.io/browserbench-qa/docs/field-note.html)

在这个虚构的缆车购票页里，页面没有横向滚动条，但 375 像素宽度下的票价仍然显示不全。原因是标签列至少要占 238 像素，整行却只有 303 像素宽。让标签列可以收缩后，价格恢复完整。

### 上手复现

1. 选择一组 375 像素的记录，通过并排、滑动和像素差异三种方式查看问题。对比票价与屏幕右侧、裁剪容器右侧的距离。
2. 打开“实时检查”，将宽度从 375 调至 450，再回到 375 并切换至修复版。此时用的是当前浏览器现场测量的结果。
3. 打开“报告”可以下载 JSON 原始记录和内嵌图片的独立 HTML 报告。

### 测试范围

Playwright 在 Chromium、Firefox 和 WebKit 上分别测试了三种窗口尺寸。基准、问题、修复三个版本一共生成 27 张截图与 18 张差异图。窄屏下三个引擎测得的容器裁剪宽度约为 57 像素。一个缺陷会同时触发视口、容器两条记录。另两种宽度下未出现该缺陷。修复后的 9 组都通过，RGB 任一通道变化超过 15 的像素数均为零。

可直接打开 `index.html` 查看记录，也可按上方命令重新采集。测试自己的本地静态示例时，给待测元素添加 `data-bench` 标记，并提供三种 `build` 参数对应的页面。建议单独指定 `--out` 保存结果。工具只能检查已标记且仍在页面中的元素，控件的 40 像素阈值是本示例的经验值。桌面浏览器测试不能替代实机验证或完整的无障碍审查。作品由 Codex 辅助开发和撰写。
