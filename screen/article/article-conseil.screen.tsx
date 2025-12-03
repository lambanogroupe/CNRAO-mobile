import { ScrollView, StatusBar, Text, View } from "react-native";
import ProfileHeaderComponent from "../../component/profile-header.component";
import { StatusBar as ExpoStatusBar } from "expo-status-bar";
import ConseilItemComponent from "../../component/conseil-item.component";
import ArtileLargeItemComponent from "../../component/artile-large-item.component";
import ModalComponent from "../../component/modal-component/modal-component";
import { useState } from "react";
import ConseilModalComponent from "../../component/conseil-modal.component";
import { useSelector } from "react-redux";
import { Can } from "../../context/ability.context";
import { Action } from "../../enum/actions.enum";
import { SubjectEnum } from "../../enum/subject.enum";
import { ColorTheme } from "../../theme/color.theme";

export default function ArticleConseilScreen() {
  const [modalOpen, setModalOpen] = useState(false);
  const conseil = useSelector((state: any) => state.conseil);
  const article = useSelector((state: any) => state.article);
  const [currentConseil, setCurrentConseil] = useState({});
  return (
    <ScrollView style={{ flex: 1, backgroundColor: ColorTheme.primary[100] }}>
      <ExpoStatusBar></ExpoStatusBar>
      <ProfileHeaderComponent></ProfileHeaderComponent>
      <Text
        style={{
          marginVertical: 5,
          fontWeight: "bold",
          fontSize: 18,
          color: ColorTheme.primary[500],
          textAlign: "center",
          fontFamily: "roboto-slab",
        }}
      >
        Conseils & articles
      </Text>
      <View style={{ marginVertical: 5 }}>
        <Text
          style={{
            color: ColorTheme.primary[500],
            marginLeft: 5,
            marginBottom: 5,
            fontSize: 15,
            fontWeight: "bold",
            fontFamily: "roboto-slab",
          }}
        >
          Conseils
        </Text>
        <ScrollView horizontal>
          {conseil.data?.data?.map((item) => (
            <ConseilItemComponent
              key={item.id}
              setModalOpen={setModalOpen}
              data={item}
              setCurrentConseil={setCurrentConseil}
              isHome={false}
            ></ConseilItemComponent>
          ))}
        </ScrollView>
      </View>
      <View style={{ marginVertical: 5 }}>
        <Text
          style={{
            color: ColorTheme.primary[500],
            marginLeft: 5,
            marginBottom: 5,
            fontSize: 15,
            fontWeight: "bold",
            fontFamily: "roboto-slab",
          }}
        >
          Articles
        </Text>
        {article.data?.data?.map((item) => (
          <ArtileLargeItemComponent
            key={item.id}
            data={item}
          ></ArtileLargeItemComponent>
        ))}
      </View>
      <ModalComponent open={modalOpen} cancelble={true} setOpen={setModalOpen}>
        {modalOpen && (
          <ConseilModalComponent
            setOpen={setModalOpen}
            currentConseil={currentConseil}
          ></ConseilModalComponent>
        )}
      </ModalComponent>
    </ScrollView>
  );
}
