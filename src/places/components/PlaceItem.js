import React, { useState, useContext } from 'react';
// import 'dotenv/config';
// import axios from "axios";
import Card from '../../shared/components/UiEement/Card';
import Button from '../../shared/components/FormElement/Button';
import Modal from '../../shared/components/UiEement/Modal';
import Map from '../../shared/components/UiEement/Map';
import { AuthContext } from '../../shared/context/auth-context';
import ErrorModel from '../../shared/components/UiEement/ErrorModel.js';
import LoadingSpinner from '../../shared/components/UiEement/LoadingSpinner.js';
import { useHttpClient } from '../../shared/hooks/http-hook.js';
import './PlaceItem.css';
// import MapComponent from './MapComponent.js';
import { useEffect } from 'react';

const PlaceItem = props => {
  const [userLocation, setUserLocation] = useState(null);
  const [destination, setDestination] = useState(null);
  const { isLoading, error, sendRequest, clearError } = useHttpClient();
  const auth = useContext(AuthContext);
  const [showMap, setShowMap] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation([position.coords.latitude, position.coords.longitude]);
      },
      (error) => {
        console.error("Error getting location:", error);
      }
    );
  }, []);

  // const fetchCoordinates = async () => {
  //   try {
  //     const response = await axios.post("http://localhost:5000/api/geocode", {
  //       address: props.address,
  //     });
  //     setDestination([response.data.latitude, response.data.longitude]);

  //   } catch (error) {
  //     console.error("Error fetching coordinates:", error);
  //   }
  // };

  const openMapHandler = () => {
    // fetchCoordinates();

    setShowMap(true);
  };

  const closeMapHandler = () => setShowMap(false);

  const showDeleteWarningHandler = () => {
    setShowConfirmModal(true);
  };

  const cancelDeleteHandler = () => {
    setShowConfirmModal(false);
  };

  const confirmDeleteHandler = async () => {
    setShowConfirmModal(false);
    try {
      await sendRequest(`${process.env.REACT_APP_BACKEND_URL}/places/${props.id}`, 'DELETE',
        null,
        { Authorization: 'Bearer ' + auth.token }

      );
      props.onDelete(props.id);
    } catch (error) {
      console.log(error)
    }
  };

  return (
    <React.Fragment>
      <ErrorModel error={error} onClear={clearError} />
      <Modal
        show={showMap}
        onCancel={closeMapHandler}
        header={props.address}
        contentClass="place-item__modal-content"
        footerClass="place-item__modal-actions"
        footer={<Button onClick={closeMapHandler}>CLOSE</Button>}
      >
        <div className="map-container">
          <Map center={props.coordinates} zoom={16} />
          {/* <MapComponent userLocation={userLocation} destination={destination} /> */}
        </div>
      </Modal>
      <Modal
        show={showConfirmModal}
        onCancel={cancelDeleteHandler}
        header="Are you sure?"
        footerClass="place-item__modal-actions"
        footer={
          <React.Fragment>
            <Button inverse onClick={cancelDeleteHandler}>
              CANCEL
            </Button>
            <Button danger onClick={confirmDeleteHandler}>
              DELETE
            </Button>
          </React.Fragment>
        }
      >
        <p>
          Do you want to proceed and delete this place? Please note that it
          {`can't`} be undone thereafter.
        </p>
      </Modal>
      <li className="place-item">
        <Card className="place-item__content">
          {isLoading && <LoadingSpinner asOverlay />}
          <div className="place-item__image">
            <img src={`${process.env.REACT_APP_ASSET_URL}/${props.image}`} alt={props.title} />
          </div>
          <div className="place-item__info">
            <h2>{props.title}</h2>
            <h3>{props.address}</h3>
            <p>{props.description}</p>
          </div>
          <div className="place-item__actions">
            <Button inverse onClick={openMapHandler}>
              VIEW ON MAP
            </Button>
            {auth.userId === props.creatorId && (
              <Button to={`/places/${props.id}`}>EDIT</Button>
            )}

            {auth.userId === props.creatorId && (
              <Button danger onClick={showDeleteWarningHandler}>
                DELETE
              </Button>
            )}
          </div>
        </Card>
      </li>
    </React.Fragment>
  );
};

export default PlaceItem;
