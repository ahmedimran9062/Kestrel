import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useRef,
} from "react";
import {
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import friendlyError from "../../utils/authErrors";
import { authReducer, createInitialState } from "./authReducer";
import { saveUser, removeUser } from "../../services/localStorage";
import { auth, db } from "../../services/firebase";
const AuthContext = createContext(null);

async function loadUser(firebaseUser) {
  const snap = await getDoc(doc(db, "users", firebaseUser.uid));
  const data = snap.exists() ? snap.data() : {};

  return {
    uid: firebaseUser.uid,
    email: firebaseUser.email,
    name: data.name || "",
    role: data.role || "customer",
  };
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, null, createInitialState);
  const isRegistering = useRef(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (isRegistering.current) return;

      if (!firebaseUser) {
        removeUser();
        dispatch({ type: "LOGOUT" });
        return;
      }

      try {
        const user = await loadUser(firebaseUser);
        saveUser(user);
        dispatch({ type: "LOGIN_SUCCESS", payload: user });
      } catch (err) {
        dispatch({ type: "LOGIN_FAILURE", payload: friendlyError(err) });
      }
    });

    return () => unsubscribe();
  }, []);

  async function register(name, email, password) {
    isRegistering.current = true;
    dispatch({ type: "LOGIN_START" });

    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      await setDoc(doc(db, "users", cred.user.uid), {
        name,
        email: cred.user.email,
        role: "customer",
      });

      const user = {
        uid: cred.user.uid,
        email: cred.user.email,
        name,
        role: "customer",
      };

      saveUser(user);
      dispatch({ type: "LOGIN_SUCCESS", payload: user });
    } catch (err) {
      dispatch({ type: "LOGIN_FAILURE", payload: friendlyError(err) });
    } finally {
      isRegistering.current = false;
    }
  }

  async function login(email, password) {
    dispatch({ type: "LOGIN_START" });

    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      dispatch({ type: "LOGIN_FAILURE", payload: friendlyError(err) });
    }
  }

  async function logout() {
    await signOut(auth);
  }

  return (
    <AuthContext.Provider value={{ ...state, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
