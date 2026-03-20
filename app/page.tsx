"use client";

import { useState } from "react";

const API_URL = "http://127.0.0.1:8000";

export default function Home() {
  const [token, setToken] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [text, setText] = useState("");
  const [deleteId, setDeleteId] = useState("");
  const [message, setMessage] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  async function signup() {
    try {
      const res = await fetch(`${API_URL}/user/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      setMessage(data.message || data.detail || "Signup failed");
    } catch {
      setMessage("Connection error");
    }
  }

  async function login() {
    try {
      const res = await fetch(`${API_URL}/user/login`, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ username, password }),
      });
      const data = await res.json();
      if (data.access_token) {
        setToken(data.access_token);
        setIsLoggedIn(true);
        setMessage(`Logged in as ${username}`);
      } else {
        setMessage(data.detail || "Login failed");
      }
    } catch {
      setMessage("Connection error");
    }
  }

  async function addVector() {
    try {
      const res = await fetch(`${API_URL}/vec/add`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ text }),
      });
      const data = await res.json();
      setMessage(data.message || data.detail || JSON.stringify(data));
      setText("");
    } catch {
      setMessage("Connection error");
    }
  }

  async function removeVector() {
    try {
      const res = await fetch(`${API_URL}/vec/${deleteId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setMessage(data.message || data.detail || JSON.stringify(data));
      setDeleteId("");
    } catch {
      setMessage("Connection error");
    }
  }

  return (
    <div className="flex flex-1 items-center justify-center p-6">
      <div className="w-full max-w-md space-y-6">
        <h1 className="text-3xl font-bold tracking-tight text-center">
          Vector DB
        </h1>

        {/* Status */}
        {message && (
          <div className="rounded-lg border bg-muted/50 px-4 py-3 text-sm text-muted-foreground">
            {message}
          </div>
        )}

        {/* Auth */}
        {!isLoggedIn ? (
          <div className="space-y-4 rounded-xl border bg-card p-6 shadow-sm">
            <h2 className="text-lg font-semibold">Auth</h2>
            <input
              className="w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <input
              className="w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
              placeholder="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <div className="flex gap-3">
              <button
                onClick={signup}
                className="flex-1 rounded-lg border px-4 py-2 text-sm font-medium transition-colors hover:bg-accent"
              >
                Signup
              </button>
              <button
                onClick={login}
                className="flex-1 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Login
              </button>
            </div>
          </div>
        ) : (
          /* Vector Operations */
          <div className="space-y-4">
            {/* Add Vector */}
            <div className="rounded-xl border bg-card p-6 shadow-sm space-y-3">
              <h2 className="text-lg font-semibold">Add Vector</h2>
              <input
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
                placeholder="Enter text to embed..."
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
              <button
                onClick={addVector}
                className="w-full rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Add
              </button>
            </div>

            {/* Delete Vector */}
            <div className="rounded-xl border bg-card p-6 shadow-sm space-y-3">
              <h2 className="text-lg font-semibold">Delete Vector</h2>
              <input
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
                placeholder="Vector ID"
                value={deleteId}
                onChange={(e) => setDeleteId(e.target.value)}
              />
              <button
                onClick={removeVector}
                className="w-full rounded-lg border border-destructive/50 px-4 py-2 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10"
              >
                Delete
              </button>
            </div>

            {/* Logout */}
            <button
              onClick={() => {
                setToken("");
                setIsLoggedIn(false);
                setMessage("Logged out");
              }}
              className="w-full rounded-lg border px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
