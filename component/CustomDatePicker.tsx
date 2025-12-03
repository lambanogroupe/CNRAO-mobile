import React, { useState } from "react";
import {
  View,
  Text,
  Modal,
  Pressable,
  StyleSheet,
  Button,
  ScrollView,
} from "react-native";

const CustomDatePicker = ({ selectedDate, onDateChange }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [tempDate, setTempDate] = useState(new Date());

  const handleConfirm = () => {
    onDateChange(tempDate);
    setModalVisible(false);
  };

  const renderPickerItems = (min, max) => {
    const items = [];
    for (let i = min; i <= max; i++) {
      items.push(
        <Pressable
          key={i}
          style={styles.pickerItem}
          onPress={() => setTempDate(new Date(tempDate.setFullYear(i)))}
        >
          <Text>{i}</Text>
        </Pressable>
      );
    }
    return items;
  };

  return (
    <View>
      <Pressable
        style={styles.datePicker}
        onPress={() => setModalVisible(true)}
      >
        <Text>
          {selectedDate
            ? selectedDate.toLocaleDateString()
            : "Sélectionnez une date"}
        </Text>
      </Pressable>

      <Modal
        transparent={true}
        visible={modalVisible}
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <ScrollView>
            <Text style={styles.modalTitle}>Sélectionnez une année</Text>
            {renderPickerItems(2000, 2030)}
          </ScrollView>
          <View style={styles.modalFooter}>
            <Button title="Confirmer" onPress={handleConfirm} />
            <Button title="Annuler" onPress={() => setModalVisible(false)} />
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  datePicker: {
    alignSelf: "center",
    backgroundColor: "white",
    padding: 10,
    borderRadius: 5,
    marginVertical: 10,
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    padding: 20,
  },
  modalTitle: { color: "white", textAlign: "center", fontSize: 18 },
  pickerItem: { flex: 1 },
  modalFooter: { alignSelf: "flex-end" },
});

export default CustomDatePicker;
