import { createStore, combineReducers, applyMiddleware } from "redux";
import { createDataReducer } from "./reducers/create-reducer.reducer";
import { ReducerEnum } from "../enum/reducer.enum";

const Store = createStore(
  combineReducers({
    requestConfig: createDataReducer(ReducerEnum.RequestConfig, {}),
    currentError: createDataReducer(ReducerEnum.CurrentError, {}),
    user: createDataReducer(ReducerEnum.User, {}),
    config: createDataReducer(ReducerEnum.Config, {}),
    conseil: createDataReducer(ReducerEnum.Conseil, {}),
    article: createDataReducer(ReducerEnum.Article, {}),
    regle: createDataReducer(ReducerEnum.Regle, {}),
    palpation: createDataReducer(ReducerEnum.Palpation, {}),
    depistage: createDataReducer(ReducerEnum.Depistage, {}),
    quizz: createDataReducer(ReducerEnum.Quizzes, {}),
    service: createDataReducer(ReducerEnum.Service, []),
    redezVous: createDataReducer(ReducerEnum.RendezVous, []),
    pasProstate: createDataReducer(ReducerEnum.PasProstate, {}),
    echoggraphie: createDataReducer(ReducerEnum.Echoggraphie, {}),
    urologie: createDataReducer(ReducerEnum.Urologie, {}),
    rapport: createDataReducer(ReducerEnum.Rapport, {}),
    autoHPV: createDataReducer(ReducerEnum.AutoHPV, {}),
    inspectionVisuelle: createDataReducer(ReducerEnum.InspectionVisuelle, {}),
    frottis :createDataReducer(ReducerEnum.Frottis, {}),
  })
);

export default Store;
