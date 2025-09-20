import { useState } from "react";

function App() {

  const [tasks, setTasks] = useState([""]);
  const [newTask, setNewTask] = useState("");


  const addTask = () => {

    if (newTask !== "") {
      console.log([tasks, newTask]);
      setTasks([...tasks, newTask]);
      setNewTask("");
    }
  }


  return (
    <div className="flex flex-col min-w-dvw min-h-screen justify-center items-center bg-zinc-950 text-white">
      <div className="flex flex-col justify-center items-center w-3/4 bg-zinc-800 rounded-lg p-5 shadow-lg border-1 border-zinc-700">
        <h1 className="text-2xl font-bold mb-5">Lista de tarefas</h1>
        <div className="flex flex-col w-full items-center">
          <div className="flex flex-col w-full">
            <label className="text-xl font-semibold mb-2 pl-1" htmlFor="nome">
              Adicionar Tarefa
            </label>
            <input
              className="bg-zinc-300 rounded-sm p-2 text-black shadow-2xl "
              type="text"
              name="nome"
              id=""
              onChange={(e) => setNewTask(e.target.value)}
              placeholder="Digite o título da tarefa"
            />
          </div>

          <button
            className="mt-2 w-1/2 bg-zinc-300 rounded-sm p-2 text-black font-semibold hover:bg-zinc-950 hover:text-white hover:cursor-pointer shadow-2xl"
            onClick={addTask}
          >
            Adicionar
          </button>
        </div>

        <div className="h-px w-full bg-zinc-500 my-3"></div>

        <div className="w-full flex flex-col space-y-2 px-4">
          {tasks.map(
            (task, index) =>
              task !==
              "" ?(
                <div
                  key={index}
                  className="flex items-center justify-between w-full "
                >
                  <h1 className=" font-semibold">{task}</h1>
                  <input type="checkbox" />
                </div>
              ) : null
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
