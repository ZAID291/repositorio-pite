from flask import Flask, render_template

app = Flask(__name__)


# ===== RUTAS =====

@app.route("/")
def inicio():
    return render_template("menu.html")


@app.route("/areas")
def areas():
    return render_template("areas.html")


@app.route("/roles")
def roles():
    return render_template("roles.html")


# ===== INICIAR SERVIDOR =====
if __name__ == "__main__":
    app.run(debug=True)