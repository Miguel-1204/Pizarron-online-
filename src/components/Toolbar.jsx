const QUICK_COLORS = ["#111827", "#2563eb", "#ef4444", "#10b981", "#f59e0b"];

export default function Toolbar({
  color,
  size,
  tool,
  onChange,
  onClear,
  onSave,
  isMinimized,
  onToggleMinimize,
}) {
  const handleColor = (nextColor) => {
    onChange?.({ color: nextColor });
  };

  const handleSize = (nextSize) => {
    onChange?.({ size: Number(nextSize) });
  };

  const handleTool = (nextTool) => {
    onChange?.({ tool: nextTool });
  };

  return (
    <aside className={`toolbar ${isMinimized ? "is-minimized" : ""}`}>
      <div className="toolbar__badge" aria-hidden="true">
        <span className="toolbar__badge-icon">{"\uD83C\uDFA8"}</span>
      </div>

      <div className="toolbar__topbar">
        <button
          type="button"
          className="toolbar__toggle"
          onClick={onToggleMinimize}
          aria-label={isMinimized ? "Expandir herramientas" : "Minimizar herramientas"}
        >
          {isMinimized ? ">" : "<"}
        </button>

        <div className="toolbar__actions">
          <button
            type="button"
            className={`icon-button ${tool === "brush" ? "is-active" : ""}`}
            onClick={() => handleTool("brush")}
            aria-label="Usar pincel"
            title="Pincel"
          >
            {"\u270F\uFE0F"}
          </button>
          <button
            type="button"
            className={`icon-button ${tool === "erase" ? "is-active" : ""}`}
            onClick={() => handleTool("erase")}
            aria-label="Usar borrador"
            title="Borrador"
          >
            {"\uD83E\uDE79"}
          </button>
          <button
            type="button"
            className="icon-button icon-button--accent"
            onClick={onSave}
            aria-label="Guardar dibujo"
            title="Guardar"
          >
            {"\uD83D\uDCBE"}
          </button>
          <button
            type="button"
            className="icon-button icon-button--warn"
            onClick={onClear}
            aria-label="Limpiar pizarra"
            title="Limpiar pizarra"
          >
            {"\uD83D\uDDD1\uFE0F"}
          </button>
        </div>
      </div>

      <div className="toolbar__content">
        <section className="panel">
          <div className="field">
            <span className="field__label">Herramienta</span>
            <div className="tool-status">
              <span className={`tool-chip ${tool === "brush" ? "is-active" : ""}`}>
                Pincel
              </span>
              <span className={`tool-chip ${tool === "erase" ? "is-active" : ""}`}>
                Borrador
              </span>
            </div>
          </div>
        </section>

        <section className="panel">
          <label className="field">
            <span className="field__label">Color</span>
            <div className="color-input">
              <input
                type="color"
                value={color}
                onChange={(event) => handleColor(event.target.value)}
                aria-label="Seleccionar color"
              />
              <strong>{color.toUpperCase()}</strong>
            </div>
          </label>

          <div className="swatches" aria-label="Colores rapidos">
            {QUICK_COLORS.map((swatch) => (
              <button
                key={swatch}
                type="button"
                className={`swatch ${swatch === color ? "is-active" : ""}`}
                style={{ "--swatch-color": swatch }}
                onClick={() => handleColor(swatch)}
                aria-label={`Usar color ${swatch}`}
              />
            ))}
          </div>
        </section>

        <section className="panel">
          <label className="field" htmlFor="brush-size">
            <span className="field__label">
              {tool === "erase" ? "Tamano del borrador" : "Trazo"}
            </span>
            <div className="range-header">
              <strong>{size}px</strong>
              <span>{size < 16 ? "Fino" : "Grueso"}</span>
            </div>
          </label>

          <input
            id="brush-size"
            className="range-input"
            type="range"
            min="1"
            max="48"
            value={size}
            onChange={(event) => handleSize(event.target.value)}
          />

          <div className="brush-preview">
            <span>Muestra</span>
            <div className="brush-preview__track">
              <div
                className="brush-preview__dot"
                style={{
                  width: `${Math.max(size, 10)}px`,
                  height: `${Math.max(size, 10)}px`,
                  backgroundColor: tool === "erase" ? "#e2e8f0" : color,
                }}
              />
            </div>
          </div>
        </section>
      </div>
    </aside>
  );
}
