import { useEffect, useState } from 'react';
import './App.css';

//interface Forecast {
//    date: string;
//    temperatureC: number;
//    temperatureF: number;
//    summary: string;
//}
interface Question {
    QuestionName: string;
    Option1: string;
    Option2: string;
    Option3: string;
    Option4: string;
    Anwser: string;
}
function App() {
    //const [forecasts, setForecasts] = useState<Forecast[]>();
    const [questions, setQuestions] = useState<Question[]>();

    useEffect(() => {
        populateQuestionData();
    }, []);

    //const contents = forecasts === undefined
    //    ? <p><em>Loading... </em></p>
    //    : <table className="table table-striped" aria-labelledby="tableLabel">
    //        <thead>
    //            <tr>
    //                <th>Date</th>
    //                <th>Temp. (C)</th>
    //                <th>Temp. (F)</th>
    //                <th>Summary</th>
    //            </tr>
    //        </thead>
    //        <tbody>
    //            {forecasts.map(forecast =>
    //                <tr key={forecast.date}>
    //                    <td>{forecast.date}</td>
    //                    <td>{forecast.temperatureC}</td>
    //                    <td>{forecast.temperatureF}</td>
    //                    <td>{forecast.summary}</td>
    //                </tr>
    //            )}
    //        </tbody>
    //    </table>;
    //    return (
    //        <div>
    //            <h1 id="tableLabel">Weather forecast</h1>
    //            <p>This component demonstrates fetching data from the server.</p>
    //            {contents}
    //        </div>
    //    );


    const contents = questions === undefined
        ? <p><em>Loading... </em></p>
        : <table className="table table-striped" aria-labelledby="tableLabel">
            <thead>
                <tr>
                    <th>Question</th>
                    <th>Option1</th>
                    <th>Option2</th>
                    <th>Option3</th>
                    <th>Option4</th>
                </tr>
            </thead>
            <tbody>
                {questions.map((question, index) =>
                    <tr key={index}>
                        <td>{question.Option1}</td>
                        <td>{question.Option2}</td>
                        <td>{question.Option3}</td>
                        <td>{question.Option4}</td>
                        {/*<td>{question.Anwser}</td>*/}
                    </tr>
                )}
            </tbody>
        </table>;

    return (
        <div>
            <h1 id="tableLabel">Trivia question</h1>
            <p>This component demonstrates fetching a question object from the server and showing the question.</p>
            {contents}
        </div>
    );

    async function populateQuestionData() {
        const response = await fetch('question');
        if (response.ok) {
            const data = await response.json();
            setQuestions(data);
        }
    }
}
//    async function populateWeatherData() {
//        const response = await fetch('weatherforecast');
//        if (response.ok) {
//            const data = await response.json();
//            setForecasts(data);
//        }
//    }
//}
export default App;