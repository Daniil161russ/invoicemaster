import { ref } from "vue";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/shared/lib/firebase";

const currentUser = ref();
const isAuthReady = ref(false);

onAuthStateChanged(auth, (user) => {
  currentUser.value = user;
  isAuthReady.value = true;
});

export const useAuth = () => {
  return { currentUser, isAuthReady };
};
