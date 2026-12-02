import usetheam from '../src/hook/usetheam'

const App = () => {
  const {data,handleChange} = usetheam()

  return (
    <>
      <div>
        {data ? (<div className="bg-blue-200 p-20 text-center"> hello</div>):(<div className="bg-red-200 p-20 text-center"> hello</div>) }
      </div>
      <div>
        <button onClick={handleChange}>change</button>
      </div>
    </>
  );
};

export default App;