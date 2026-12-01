import { useState } from "react";

type Props = {
  onSearch: (mhz: number) => boolean;
};

function FrequencySearch({ onSearch }: Props) {
  const [text, setText] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit() {
    const mhz = parseFloat(text);
    if (Number.isNaN(mhz) || mhz <= 0) {
      setMessage("Enter a frequency in MHz, like 915.");
      return;
    }
    const found = onSearch(mhz);
    setMessage(found ? "" : `No band in the data at ${mhz} MHz.`);
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        handleSubmit();
      }}
      style={{ display: "flex", gap: 8, alignItems: "center", margin: "12px 0" }}
    >
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="e.g. 915"
      />
      <button type="submit">Find</button>
      {message && <span>{message}</span>}
    </form>
  );
}

export default FrequencySearch;