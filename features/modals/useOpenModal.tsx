import { dismissAppModal, ModalType, openAppModal } from "../../store/appSlice";
import type { AppDispatch } from "@/store";
import { useDispatch } from "react-redux";

export const useOpenModal = (modalType: ModalType) => {
  const dispatch = useDispatch<AppDispatch>();

  const openModal = () => {
    dispatch(openAppModal(modalType));
  };

  const closeModal = () => {
    dispatch(dismissAppModal());
  };

  return { openModal, closeModal };
};

export const useOpenDirectModal = () => {
  const dispatch = useDispatch<AppDispatch>();

  const openModal = (modalType: ModalType) => {
    dispatch(openAppModal(modalType));
  };

  const closeModal = () => {
    dispatch(dismissAppModal());
  };

  return { openModal, closeModal };
};
