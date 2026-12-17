export default function Fields({ fields, data = {} }) {
  return (
    <div className="form-grid">
      {fields.map((f, i) => {
        if (f.grup) return <div key={i} className="grup">{f.grup}</div>;
        let v = data?.[f.k];
        if (v instanceof Date) v = v.toISOString().slice(0, 10);
        if (f.type === "date" && typeof v === "string") v = v.slice(0, 10);
        if (f.type === "bool")
          return (
            <label key={f.k} className="f" style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
              <input type="checkbox" name={f.k} defaultChecked={!!v} /> {f.l}
            </label>
          );
        return (
          <label key={f.k} className={"f" + (f.wide ? " wide" : "")}>
            {f.l}{f.req && " *"}
            {f.opts ? (
              <select name={f.k} defaultValue={v ?? ""}>
                <option value="">— pilih —</option>
                {f.opts.map((o) => <option key={o}>{o}</option>)}
              </select>
            ) : (
              <input name={f.k} type={f.type === "num" ? "text" : f.type || "text"} inputMode={f.inputMode || (f.type === "num" ? "decimal" : undefined)}
                defaultValue={v ?? ""} placeholder={f.ph} required={f.req} />
            )}
          </label>
        );
      })}
    </div>
  );
}
