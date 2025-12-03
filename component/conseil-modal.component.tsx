import { ResizeMode, Video } from "expo-av";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar as ExpoStatusBar } from "expo-status-bar";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  ImageBackground,
  StatusBar,
  Text,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import HTMLRender from "react-native-render-html";
import { useSelector } from "react-redux";
import { objectIsEmpty } from "../Rethinktecture/functions/object.function";
import { useRequest } from "../Rethinktecture/hook/fetch-data.hook";
import { GET_RESOURCE_REQUEST } from "../Store/reducers/action";
import { ColorTheme } from "../theme/color.theme";

export default function ConseilModalComponent({ currentConseil, setOpen }) {
  const [index, setIndex] = useState(0);
  const { fetchData } = useRequest();
  const [conseil, setConseil] = useState({});
  const video = useRef(null);
  const [isPlay, setIsPlay] = useState(false);
  const [status, setStatus] = useState({});
  const requestConfig = useSelector((state: any) => state.requestConfig);
  const [type, setType] = useState("");

  const fetchRequest = useCallback(async (uri: string, query?: object) => {
    const { error, data } = await fetchData({
      type: GET_RESOURCE_REQUEST,
      uri: uri,
      payload: { query },
    });
    if (error.code === -1) return data;
  }, []);

  const handlePreviousPress = useCallback(() => {
    if (index > 0) setIndex(index - 1);
    else setOpen(false);
  }, [index]);

  const handleNextPress = useCallback(() => {
    if (index + 1 < conseil?.slides?.length) setIndex(index + 1);
    else setOpen(false);
  }, [conseil, index]);

  useEffect(() => {
    (async () => {
      const conseil = await fetchRequest(`v1/web/advices/${currentConseil.id}`);
      setConseil(conseil);
    })();
  }, []);

  useEffect(() => {
    const extension = conseil?.slides?.[index]?.picture?.split(".")?.pop();
    if (extension) setType(extension === "mp4" ? "video" : "image");
  }, [conseil, index]);

  useEffect(() => {
    if (!objectIsEmpty(status)) {
      setIsPlay(true);
    }
  }, [status]);

  useEffect(() => {
    if (isPlay) video?.current?.playAsync();
    else video?.current?.pauseAsync();
  }, [isPlay]);

  return (
    <View style={{ flex: 1, backgroundColor: "white", width: "100%" }}>
      <ExpoStatusBar hidden />
      <View
        style={{
          width: "90%",
          position: "absolute",
          zIndex: 5,
          top: StatusBar.currentHeight as number,
          flexDirection: "row",
          alignSelf: "center",
        }}
      >
        {conseil?.slides?.map((_, index2) => (
          <View
            key={index2}
            style={{
              flex: 1,
              height: 5,
              borderRadius: 5,
              marginHorizontal: 5,
              backgroundColor:
                index === index2 ? ColorTheme.secondary[500] : "white",
            }}
          />
        ))}
      </View>

      {!objectIsEmpty(conseil) ? (
        <View style={{ flex: 1, backgroundColor: "white" }}>
          {type === "image" ? (
            <ImageBackground
              source={{
                uri: `${requestConfig.data.baseUrl.replace("/api", "")}${conseil?.slides[index]?.picture}`,
              }}
              style={{ flex: 1, width: "100%" }}
              resizeMode="cover"
            >
              <LinearGradient
                colors={["rgba(0,0,0,0)", "rgba(0,0,0,0.5)"]}
                style={{ flex: 1, flexDirection: "row" }}
                end={{ x: 0, y: 1.2 }}
              >
                <TouchableWithoutFeedback onPress={handlePreviousPress}>
                  <View style={{ flex: 1 }} />
                </TouchableWithoutFeedback>
                <TouchableWithoutFeedback onPress={handleNextPress}>
                  <View style={{ flex: 1 }} />
                </TouchableWithoutFeedback>
              </LinearGradient>
            </ImageBackground>
          ) : (
            <View style={{ flex: 1, width: "100%", backgroundColor: "black" }}>
              <Video
                ref={video}
                source={{
                  uri: `${requestConfig.data.baseUrl.replace("/api", "")}${conseil?.slides[index]?.picture}`,
                }}
                onPlaybackStatusUpdate={(status) => setStatus(() => status)}
                volume={1}
                style={{ flex: 1 }}
                useNativeControls
                resizeMode={ResizeMode.CONTAIN}
              />
              <View
                style={{
                  position: "absolute",
                  zIndex: 100,
                  height: "100%",
                  width: "100%",
                  flexDirection: "row",
                }}
              >
                <TouchableWithoutFeedback onPress={handlePreviousPress}>
                  <View style={{ flex: 1 }} />
                </TouchableWithoutFeedback>
                <TouchableWithoutFeedback onPress={handleNextPress}>
                  <View style={{ flex: 1 }} />
                </TouchableWithoutFeedback>
              </View>
            </View>
          )}

          {/* Titre + commentaire */}
          <View style={{ position: "absolute", bottom: 20, marginLeft: 15 }}>
            <Text
              style={{
                color: "white",
                fontSize: 20,
                fontFamily: "roboto-slab",
              }}
            >
              {conseil?.slides[index]?.name}
            </Text>
            <View style={{ marginTop: 10, marginBottom: 10 }}>
              <HTMLRender
                source={{ html: conseil?.slides[index]?.comment }}
                baseStyle={{
                  color: "white",
                  fontSize: 18,
                  fontFamily: "roboto-slab",
                }}
                contentWidth={100}
              />
            </View>
          </View>

         
          <View
            style={{
              position: "absolute",
              top: "10%",
              left: 60,
              right: 0,
              alignItems: "center",
            }}
          >
              <TouchableWithoutFeedback onPress={handleNextPress}>
            <LinearGradient
              colors={["rgba(0,0,0,0.7)", "rgba(0,0,0,0.3)"]}
              style={{
                paddingVertical: 10,
                paddingHorizontal: 20,
                borderRadius: 20,
              }}
            >
              <Text
                style={{
                  color: "white",
                  
                  fontFamily: "roboto-slab",
                  textShadowColor: "rgba(0, 0, 0, 0.8)",
                  textShadowOffset: { width: 1, height: 2 },
                  textShadowRadius: 4,
                  textAlign: "center",
                  fontSize: 18,
                }}
              >
                Touchez pour la suite
              </Text>
            </LinearGradient>
            </TouchableWithoutFeedback>
          </View>

        </View>
      ) : (
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <ActivityIndicator color={ColorTheme.secondary[500]} size="large" />
        </View>
      )}
    </View>
  );
}
