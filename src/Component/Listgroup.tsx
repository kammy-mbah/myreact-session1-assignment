function Listgroup() {
  const List = [
    { id: 1, status: "What is react" },
    { id: 2, status: "Folder structure in react" },
    { id: 3, status: "JSX" },
    { id: 4, status: "Rendering lists" },
    { id: 4, status: "Conditional Rendering" },
  ];
  return (
    <>
      <h1> This is a react project</h1>
      <li>
        {List.map((result) => (
          <ol key={result.id}>{result.status}</ol>
        ))}
      </li>
    </>
  );
}
export default Listgroup;
