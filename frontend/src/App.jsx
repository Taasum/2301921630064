import {useEffect,useState} from "react";

import {getNotifications} from "./services/api";

import {sortNotifications} from "./utils/sortNotifications";

import NotificationCard from "./components/NotificationCard";

import "./App.css";

function App(){

    const [notifications,setNotifications]=useState([]);

    const [loading,setLoading]=useState(true);

    useEffect(()=>{

        async function fetchData(){

            try{

                const data=await getNotifications();

                const sorted=sortNotifications(data);

                setNotifications(sorted.slice(0,10));

            }

            catch(error){

                console.log(error);

            }

            finally{

                setLoading(false);

            }

        }

        fetchData();

        const interval=setInterval(fetchData,5000);

        return ()=>clearInterval(interval);

    },[]);

    if(loading){

        return <h1>Loading...</h1>;

    }

    return(

        <div className="container">

            <h1>Priority Inbox</h1>

            {

                notifications.map(notification=>

                    <NotificationCard

                        key={notification.ID}

                        notification={notification}

                    />

                )

            }

        </div>

    );

}

export default App;