"use client";

import { Map, Placemark, YMaps } from "@pbe/react-yandex-maps";
import styles from "./contacts.module.css";

export default function ContactMap() {
  return (
    <YMaps query={{lang: "ru_RU", apikey: "4f825c30-1baa-406e-9ea6-bc7b2b438c5d"}}>
      <Map className={`${styles.mapBlockMap} ${styles.map}`} width={`430px`} height={`367px`} defaultState={{ center: [55.722588, 37.452112], zoom: 17 }}>
        <Placemark geometry={[55.722588, 37.452112]} />
      </Map>
    </YMaps>
  );
}
