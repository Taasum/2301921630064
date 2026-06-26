function NotificationCard({notification}){

    return(

        <div className="card">

            <h2>{notification.Type}</h2>

            <p>{notification.Message}</p>

            <small>{notification.Timestamp}</small>

        </div>

    );

}

export default NotificationCard;