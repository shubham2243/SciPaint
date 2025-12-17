<p align="center">
  <img src="static/SciPaint.png" alt="SciPaint Logo" width="200"/>
</p>

# SciPaint

A web-based application for drawing chemical structures.


## Features

*   **Drawing Tools**: Pencil, eraser, lines, basic shapes (rectangles, circles, etc.).
*   **Scientific Symbols**: Draw chemical bonds (single, double, triple), benzene rings, reaction arrows, charges, and more.
*   **Element Stamping**: Place element symbols on the canvas using an interactive Periodic Table.
*   **Select and Move**: Select any element on the canvas and move it to a new position.
*   **History**: Unlimited undo and redo functionality.
*   **Export**: Export your drawings to PNG or SVG format. Includes a helper for LaTeX integration.
*   **Grid Toggle**: Overlay a customizable grid on the canvas for precision drawing. Control visibility and grid size.

## How to run

1.  **Set up the environment:**
    *   Make sure you have Python 3 installed.
    *   Create a virtual environment: `python -m venv .venv`
    *   Activate the virtual environment:
        *   Windows: `.venv\Scripts\activate`
        *   macOS/Linux: `source .venv/bin/activate`
    *   Install the dependencies: `pip install -r requirements.txt`

2.  **Run the application:**
    *   Start the server: `uvicorn main:app --reload`
    *   Open your browser and navigate to `http://127.0.0.1:8000`

## Roadmap

*   **Full SVG Export**: Improve SVG export to support all scientific symbols and shapes.
*   **In-Canvas Text Editing**: Upgrade the text tool to allow for rich text editing directly on the canvas.
*   **Resize and Rotate**: Add handles to the selection tool to allow for resizing and rotation of elements.
*   **Expanded Symbol Support**: Implement drawing logic for all planned chemistry, biology, and math symbols.

## Citation Request

If you use SciPaint in your research or work, please consider citing it. While there isn't a formal publication yet, acknowledging the tool helps its visibility and development. You can cite it as:

```
Shubham Tarafder. SciPaint. (2025). URL: [Link to your GitHub Repository]
```
(Remember to replace `[Link to your GitHub Repository]` with the actual URL once uploaded.)

