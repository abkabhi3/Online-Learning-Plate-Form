export default function SearchBar({ onSearch }) {
  const [value, setValue] = React.useState('');
  return (
    <div className="search-bar">
      <input value={value} onChange={e => setValue(e.target.value)} placeholder="Search for courses..." />
      <button onClick={() => onSearch(value)}>Explore Courses</button>
    </div>
  );
}
