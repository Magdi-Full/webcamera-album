import { useEffect, useRef, useState } from "react";
import scss from "./album.module.scss";
import Webcam from "react-webcam";
import axios from "axios";
import { FaCamera } from "react-icons/fa";
import { RiSendPlaneFill } from "react-icons/ri";

interface IPicture {
  url: string;
}

export default function Album() {
  const webcameraRef = useRef<null | Webcam>(null);

  const [imageURL, setImageURL] = useState<string>("");
  const [pictures, setPictures] = useState<IPicture[]>([]);

  const getScreenshot = () => {
    const imageURL = webcameraRef.current?.getScreenshot();
    setImageURL(imageURL!);
  };

  const sendPicture = async () => {
    if (!imageURL) {
      console.log("Take a picture");
      return;
    }
    try {
      const blob = await fetch(imageURL).then((res) => res.blob());
      const formData = new FormData();
      formData.append("file", blob, "picture.png");

      const response = await axios.post(
        "https://e725e560ced68c64.mokky.dev/uploads",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      await axios.post(
        "https://api-crud.elcho.dev/api/v1/c5cf0-b3307-e461e/Album",
        response.data
      );
    } catch (error) {
      console.log(error);
    }
  };

  const getPicturesFromAPI = async () => {
    const { data } = await axios.get(
      "https://api-crud.elcho.dev/api/v1/c5cf0-b3307-e461e/Album"
    );
    setPictures(data.data);
  };

  useEffect(() => {
    getPicturesFromAPI();
  }, [pictures]);

  return (
    <div className={scss.container}>
      <div className="container">
        <div className={scss.mainContainer}>
          <div className={scss.cam}>
            <Webcam className={scss.webcam} ref={webcameraRef} />
            <span onClick={getScreenshot}>
              <FaCamera />
            </span>
            <span onClick={sendPicture}>
              <RiSendPlaneFill />
            </span>
            <img src={imageURL} alt="" />
          </div>
          <div className={scss.list}>
            {pictures.map((item) => (
              <div className={scss.card}>
                <img src={item.url} alt="" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
