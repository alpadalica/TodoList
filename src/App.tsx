import './App.css'
import {TodolistItem} from "./components/TodolistItem";

export type Task = {
    id: number
    title: string
    isDone: boolean
}

const tasks1: Task[] = [
    {id: 1, title: 'HTML&CSS', isDone: true},
    {id: 2, title: 'JS', isDone: true},
    {id: 3, title: 'ReactJS', isDone: false},
    {id: 4, title: 'Redux', isDone: false},
]


export const App = () => {
    return (
        <div className="app">
            <TodolistItem title='What to learn?' tasks={tasks1} date="04.08.2026"/>
        </div>
    )
}
