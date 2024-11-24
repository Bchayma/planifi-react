// import axios from 'axios'

// const baseUrl= "http://localhost/5000"

// const getAllPlanifi = (setPlanifi) => {
//     axios
//     .get(baseUrl)
//     .then(({data}) =>{
//         console.log('data --->',data);
//         setPlanifi(data)
//     })
// }

// const addProject = (text)
// export {getAllPlanifi}
import axios from 'axios';

const instance = axios.create({
    baseURL: 'http://localhost:5000', // Remplacez par l'URL de votre backend
    timeout: 10000,
});

export default instance;
