import tkinter as tk
from tkinter import messagebox
from zipfile import sizeEndCentDir


def login():
    username = entry_username.get()
    password = entry_password.get()

    if username and password:
        messagebox.showinfo("Login Success", "Welcome, Admin!")
    else:
        messagebox.showerror("Login Failed", "Invalid Username or Password")


root = tk.Tk()
root.title("Login Page")
root.geometry("300x200")

# Username label + entry
label_username = tk.Label(root, text="Username:")
label_username.pack(pady=10)
entry_username = tk.Entry(root)
entry_username.pack(pady=10)

# Password label + entry
label_password = tk.Label(root, text="Password:")
label_password.pack(pady=10)
entry_password = tk.Entry(root, show="*")  # hides password with '*'
entry_password.pack(pady=10)

# Login button
btn_login = tk.Button(root, text="login", command=login,bg ="black",fg = "white")
btn_login.pack(pady=10)
# Run the Tkinter loop
root.mainloop()
