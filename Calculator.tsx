import { useState } from "react";
const Calculator = () => {
  const [data, setData] = useState("");

  const getValue = (event) => {
    setData(data.concat(event.target.value));

    console.log(event.target.value);
  };

  const calculation = () => {
    setData(eval(data).toString());
  };

  const backdata = () => {
    setData(data.slice(0, -1));
  };
  const removedata = () => {
    setData("");
  };

  return (
    <div>
      <h1> Calculator</h1>

      <div className="container">
        <input
          type="text "
          placeholder="enter number"
          className="inp"
          value={data}
        />
        <br />
        <br />
        <div>
          <button onClick={getValue} value="1">
            1
          </button>
          <button onClick={getValue} value="2">
            {" "}
            2
          </button>
          <button onClick={getValue} value="3">
            {" "}
            3
          </button>
          <button onClick={getValue} value="4">
            {" "}
            4
          </button>
          <button onClick={getValue} value="5">
            {" "}
            5
          </button>
          <button onClick={getValue} value="6">
            {" "}
            6
          </button>
          <button onClick={getValue} value="7">
            7
          </button>
          <button onClick={getValue} value="8">
            {" "}
            8
          </button>
          <button onClick={getValue} value="9">
            {" "}
            9
          </button>
          <button onClick={getValue} value="0">
            {" "}
            0
          </button>
          <button onClick={getValue} value="+">
            {" "}
            +
          </button>

          <button onClick={getValue} value="-">
            {" "}
            -
          </button>
          <button onClick={getValue} value="*">
            {" "}
            *
          </button>
          <button onClick={getValue} value="/">
            {" "}
            /
          </button>
          <button onClick={calculation}> =</button>

          <button onClick={removedata}> AC</button>

          <button onClick={backdata}> BACK</button>
        </div>
      </div>
    </div>
  );
};
export default Calculator;
