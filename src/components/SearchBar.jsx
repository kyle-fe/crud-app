export function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <label htmlFor="task-search">搜索任务</label>
      <input
        id="task-search"
        onChange={(event) => onChange(event.target.value)}
        placeholder="按标题搜索"
        type="search"
        value={value}
      />
    </div>
  )
}
