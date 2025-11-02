import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import backgroundImage from "@/assets/nature-background.jpg";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  onAuthStateChanged,
} from "firebase/auth";
import { auth, db } from "@/firebaseConfig";
import { doc, setDoc } from "firebase/firestore";



const Auth = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  // redirect if already logged in
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) navigate("/home");
    });
    return unsubscribe;
  }, [navigate]);

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupName, setSignupName] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail || !loginPassword) {
      toast.error("Please fill in all fields");
      return;
    }
    setIsLoading(true);
    try {
      await signInWithEmailAndPassword(auth, loginEmail, loginPassword);
      toast.success("Welcome back!");
      setTimeout(() => navigate("/home"), 1000);
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Auth.jsx

const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!signupEmail || !signupPassword || !signupName) {
        toast.error("Please fill in all fields");
        return;
    }
    setIsLoading(true);
    try {
        // 1. Create user in Firebase Authentication
        const userCredential = await createUserWithEmailAndPassword(
            auth,
            signupEmail,
            signupPassword
        );
        
        const user = userCredential.user;

        // 2. Update Auth profile with display name
        if (user) {
            await updateProfile(user, { displayName: signupName });

            // 3. Store user data in Firestore Database 🔥
            const userRef = doc(db, "users", user.uid); // Create a reference to the new document
            await setDoc(userRef, {
                uid: user.uid,
                name: signupName,
                email: signupEmail,
                createdAt: new Date(),
            });
            // ----------------------------------------------------
        }
        
        toast.success("Account created and data saved!");
        setTimeout(() => navigate("/home"), 1000);
    } catch (error: any) {
        toast.error(error.message);
    } finally {
        setIsLoading(false);
    }
};

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center p-4 relative overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="absolute inset-0 bg-background/20 backdrop-blur-[2px]" />
      <div className="w-full max-w-md relative z-10 animate-fade-in-scale">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold mb-3 text-white drop-shadow-lg">
            MannSahay
          </h1>
          <p className="text-foreground text-lg font-medium drop-shadow-md">
            Your journey to wellness begins here
          </p>
        </div>

        <Card className="border-border/50 shadow-2xl backdrop-blur-md bg-card/60">
          <CardHeader>
            <CardTitle className="text-2xl text-center">Welcome</CardTitle>
            <CardDescription className="text-center">
              Sign in or create a new account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6 bg-background/70 backdrop-blur-sm">
                <TabsTrigger value="login">Login</TabsTrigger>
                <TabsTrigger value="signup">Sign Up</TabsTrigger>
              </TabsList>

              {/* Login */}
              <TabsContent value="login">
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label>Email</Label>
                    <Input
                      type="email"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Password</Label>
                    <Input
                      type="password"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-primary to-secondary"
                    disabled={isLoading}
                  >
                    {isLoading ? "Signing in..." : "Sign In"}
                  </Button>
                </form>
              </TabsContent>

              {/* Sign Up */}
              <TabsContent value="signup">
                <form onSubmit={handleSignup} className="space-y-4">
                  <div className="space-y-2">
                    <Label>Full Name</Label>
                    <Input
                      type="text"
                      value={signupName}
                      onChange={(e) => setSignupName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Email</Label>
                    <Input
                      type="email"
                      value={signupEmail}
                      onChange={(e) => setSignupEmail(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Password</Label>
                    <Input
                      type="password"
                      value={signupPassword}
                      onChange={(e) => setSignupPassword(e.target.value)}
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-secondary to-accent"
                    disabled={isLoading}
                  >
                    {isLoading ? "Creating..." : "Create Account"}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <p className="text-center mt-6 text-xs text-white font-bold drop-shadow-md">
          By continuing, you agree to our Terms and Privacy Policy
        </p>
      </div>
    </div>
  );
};

export default Auth;



// src/pages/Auth.tsx

// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { toast } from "sonner";

// // Firebase Imports
// import {
//     signInWithEmailAndPassword,
//     createUserWithEmailAndPassword,
//     updateProfile,
//     onAuthStateChanged,
// } from "firebase/auth";
// import { doc, setDoc } from "firebase/firestore";

// // Services imported from your config file
// import { auth, db } from "./FireConfig";

// // UI Component Imports
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import backgroundImage from "@/assets/nature-background.jpg";


// const Auth = () => {
//     const navigate = useNavigate();
    
//     // States for Component Logic
//     const [isLoading, setIsLoading] = useState(false); // Button loading state
//     // FIX: State to manage initial check to prevent redirect error
//     const [authLoading, setAuthLoading] = useState(true); 

//     // States for Form Data
//     const [loginEmail, setLoginEmail] = useState("");
//     const [loginPassword, setLoginPassword] = useState("");
//     const [signupEmail, setSignupEmail] = useState("");
//     const [signupPassword, setSignupPassword] = useState("");
//     const [signupName, setSignupName] = useState("");

//     // FIX: Redirect and Auth State Check
//     useEffect(() => {
//         const unsubscribe = onAuthStateChanged(auth, (user) => {
//             if (user) {
//                 // User is signed in, redirect
//                 navigate("/home");
//             } else {
//                 // Auth check complete, show the login/signup form
//                 setAuthLoading(false);
//             }
//         });
//         return unsubscribe;
//     }, [navigate]);

//     const handleLogin = async (e: React.FormEvent) => {
//         e.preventDefault();
//         if (!loginEmail || !loginPassword) {
//             toast.error("Please fill in all fields");
//             return;
//         }
//         setIsLoading(true);
//         try {
//             await signInWithEmailAndPassword(auth, loginEmail, loginPassword);
//             toast.success("Welcome back!");
//             // The useEffect listener handles the redirect after successful login
//         } catch (error: any) {
//             toast.error(error.message);
//         } finally {
//             setIsLoading(false);
//         }
//     };

//     const handleSignup = async (e: React.FormEvent) => {
//         e.preventDefault();
//         if (!signupEmail || !signupPassword || !signupName) {
//             toast.error("Please fill in all fields");
//             return;
//         }
//         setIsLoading(true);
//         try {
//             // 1. Create user in Firebase Authentication
//             const userCredential = await createUserWithEmailAndPassword(
//                 auth,
//                 signupEmail,
//                 signupPassword
//             );
            
//             const user = userCredential.user;

//             if (user) {
//                 // 2. Update Auth profile with display name
//                 await updateProfile(user, { displayName: signupName });

//                 // 3. Store custom user data in Firestore Database
//                 const userRef = doc(db, "users", user.uid); 
//                 await setDoc(userRef, {
//                     uid: user.uid,
//                     name: signupName,
//                     email: signupEmail,
//                     createdAt: new Date(),
//                 });
//             }
            
//             toast.success("Account created and data saved!");
//             // The useEffect listener handles the redirect after successful signup
//         } catch (error: any) {
//             toast.error(error.message);
//         } finally {
//             setIsLoading(false);
//         }
//     };

//     // FIX: Render loading screen until the initial auth check is complete
//     if (authLoading) {
//         return (
//             <div className="min-h-screen w-full flex items-center justify-center bg-gray-900 text-white">
//                 <p>Checking authentication state...</p>
//             </div>
//         );
//     }

//     return (
//         <div
//             className="min-h-screen w-full flex items-center justify-center p-4 relative overflow-hidden bg-cover bg-center"
//             style={{ backgroundImage: `url(${backgroundImage})` }}
//         >
//             <div className="absolute inset-0 bg-background/20 backdrop-blur-[2px]" />
//             <div className="w-full max-w-md relative z-10 animate-fade-in-scale">
//                 <div className="text-center mb-8">
//                     <h1 className="text-5xl font-bold mb-3 text-white drop-shadow-lg">
//                         MannSahay
//                     </h1>
//                     <p className="text-foreground text-lg font-medium drop-shadow-md">
//                         Your journey to wellness begins here
//                     </p>
//                 </div>

//                 <Card className="border-border/50 shadow-2xl backdrop-blur-md bg-card/60">
//                     <CardHeader>
//                         <CardTitle className="text-2xl text-center">Welcome</CardTitle>
//                         <CardDescription className="text-center">
//                             Sign in or create a new account
//                         </CardDescription>
//                     </CardHeader>
//                     <CardContent>
//                         <Tabs defaultValue="login" className="w-full">
//                             <TabsList className="grid w-full grid-cols-2 mb-6 bg-background/70 backdrop-blur-sm">
//                                 <TabsTrigger value="login">Login</TabsTrigger>
//                                 <TabsTrigger value="signup">Sign Up</TabsTrigger>
//                             </TabsList>

//                             {/* Login */}
//                             <TabsContent value="login">
//                                 <form onSubmit={handleLogin} className="space-y-4">
//                                     <div className="space-y-2">
//                                         <Label>Email</Label>
//                                         <Input
//                                             type="email"
//                                             value={loginEmail}
//                                             onChange={(e) => setLoginEmail(e.target.value)}
//                                         />
//                                     </div>
//                                     <div className="space-y-2">
//                                         <Label>Password</Label>
//                                         <Input
//                                             type="password"
//                                             value={loginPassword}
//                                             onChange={(e) => setLoginPassword(e.target.value)}
//                                         />
//                                     </div>
//                                     <Button
//                                         type="submit"
//                                         className="w-full bg-gradient-to-r from-primary to-secondary"
//                                         disabled={isLoading}
//                                     >
//                                         {isLoading ? "Signing in..." : "Sign In"}
//                                     </Button>
//                                 </form>
//                             </TabsContent>

//                             {/* Sign Up */}
//                             <TabsContent value="signup">
//                                 <form onSubmit={handleSignup} className="space-y-4">
//                                     <div className="space-y-2">
//                                         <Label>Full Name</Label>
//                                         <Input
//                                             type="text"
//                                             value={signupName}
//                                             onChange={(e) => setSignupName(e.target.value)}
//                                         />
//                                     </div>
//                                     <div className="space-y-2">
//                                         <Label>Email</Label>
//                                         <Input
//                                             type="email"
//                                             value={signupEmail}
//                                             onChange={(e) => setSignupEmail(e.target.value)}
//                                         />
//                                     </div>
//                                     <div className="space-y-2">
//                                         <Label>Password</Label>
//                                         <Input
//                                             type="password"
//                                             value={signupPassword}
//                                             onChange={(e) => setSignupPassword(e.target.value)}
//                                         />
//                                     </div>
//                                     <Button
//                                         type="submit"
//                                         className="w-full bg-gradient-to-r from-secondary to-accent"
//                                         disabled={isLoading}
//                                     >
//                                         {isLoading ? "Creating..." : "Create Account"}
//                                     </Button>
//                                 </form>
//                             </TabsContent>
//                         </Tabs>
//                     </CardContent>
//                 </Card>

//                 <p className="text-center mt-6 text-xs text-white font-bold drop-shadow-md">
//                     By continuing, you agree to our Terms and Privacy Policy
//                 </p>
//             </div>
//         </div>
//     );
// };

// export default Auth;