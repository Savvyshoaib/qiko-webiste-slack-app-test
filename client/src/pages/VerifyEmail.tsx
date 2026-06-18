import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, CheckCircle, AlertCircle } from "lucide-react";
import { trpc } from "@/lib/trpc";

export default function VerifyEmail() {
  const router = useRouter();
  const search = useSearchParams();
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [message, setMessage] = useState("");

  // Extract token from URL
  const token = search.get("token");
  const verifyMutation = trpc.email.verify.useMutation();

  useEffect(() => {
    if (!token) {
      setStatus("error");
      setMessage("No verification token provided");
      return;
    }

    // Call verification endpoint
    verifyMutation.mutate(
      { token },
      {
        onSuccess: () => {
          setStatus("success");
          setMessage("Your email has been verified! Thank you.");
          setTimeout(() => router.push("/"), 3000);
        },
        onError: (error) => {
          setStatus("error");
          setMessage(error.message || "Failed to verify email. Token may be expired or invalid.");
        },
      }
    );
  }, [token, router]);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <Card className="max-w-md w-full glass-card">
        <CardHeader className="text-center">
          {status === "loading" && (
            <>
              <Loader2 className="w-8 h-8 animate-spin text-indigo mx-auto mb-4" />
              <CardTitle>Verifying Email</CardTitle>
              <CardDescription>Please wait while we verify your email address...</CardDescription>
            </>
          )}

          {status === "success" && (
            <>
              <CheckCircle className="w-8 h-8 text-green-500 mx-auto mb-4" />
              <CardTitle>Email Verified</CardTitle>
              <CardDescription>{message}</CardDescription>
            </>
          )}

          {status === "error" && (
            <>
              <AlertCircle className="w-8 h-8 text-red-500 mx-auto mb-4" />
              <CardTitle>Verification Failed</CardTitle>
              <CardDescription>{message}</CardDescription>
            </>
          )}
        </CardHeader>

        <CardContent className="text-center">
          {status !== "loading" && (
            <Button onClick={() => router.push("/")} className="w-full">
              Return to Home
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
