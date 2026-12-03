
import React, { useEffect, useState } from "react";
import {
  collection,
  addDoc,
  onSnapshot
} from "firebase/firestore";

import { db } from "./firebase";
import { collectionName, envLabel } from "./config";

function ParkingBoard() {

  const [slots, setSlots] = useState([]);

  const [slotNumber, setSlotNumber] = useState("");
  const [vehicleNumber, setVehicleNumber] = useState("");
  const [status, setStatus] = useState("Occupied");

  useEffect(() => {

    const parkingRef = collection(db, collectionName);

    const unsubscribe = onSnapshot(parkingRef, (snapshot) => {

      const slotData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }));

      setSlots(slotData);

    });

    return () => unsubscribe();

  }, []);

  const addSlot = async (e) => {

    e.preventDefault();

    if (!slotNumber || !vehicleNumber) {
      alert("Please fill all fields");
      return;
    }

    try {

      await addDoc(collection(db, collectionName), {
        slotNumber: slotNumber,
        vehicleNumber: vehicleNumber,
        status: status
      });

      setSlotNumber("");
      setVehicleNumber("");
      setStatus("Occupied");

      alert("Parking Slot Added Successfully");

    } catch (error) {

      console.log(error);
      alert("Error adding parking slot");

    }

  };

  return (

    <div className="container">

      <div className="banner">
        {envLabel}
      </div>

      <h1>Parking Desk</h1>

      <form onSubmit={addSlot} className="parking-form">

        <input
          type="text"
          placeholder="Slot Number (P-12)"
          value={slotNumber}
          onChange={(e) => setSlotNumber(e.target.value)}
        />

        <input
          type="text"
          placeholder="Vehicle Number (GJ00AB0000)"
          value={vehicleNumber}
          onChange={(e) => setVehicleNumber(e.target.value)}
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="Occupied">Occupied</option>
          <option value="Free">Free</option>
        </select>

        <button type="submit">Add Parking Slot</button>

      </form>

      <h2>Parking Slots ({slots.length})</h2>

      <div className="slot-list">

        {slots.map((slot) => (

          <div className="slot-card" key={slot.id}>

            <h3>{slot.slotNumber}</h3>

            <p>Vehicle: {slot.vehicleNumber}</p>

            <p>
              Status:
              <span className={slot.status === "Free" ? "free" : "occupied"}>
                {" "}{slot.status}
              </span>
            </p>

          </div>

        ))}

      </div>

    </div>

  );

}

export default ParkingBoard;
