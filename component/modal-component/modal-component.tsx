import { Modal, Pressable } from "react-native";

export default function ModalComponent({ open, cancelble, setOpen, children }) {
  return (
    <Modal
      onRequestClose={cancelble ? () => setOpen(false) : null}
      visible={open}
      transparent
      onClose={() => setOpen(false)}
    >
      <Pressable
        style={{
          flex: 1,
          backgroundColor: "rgba(0,0,0,0.4)",
          justifyContent: "center",
          alignItems: "center",
        }}
        onPress={cancelble ? () => setOpen(false) : null}
      >
        {children}
      </Pressable>
    </Modal>
  );
}
