let saldo = 540000;
let opcion;

//funcion para ingresar usuario//
function ingresaUsuario(mensaje) {
    const usuario = prompt(mensaje);
    return usuario;
}
const usuario = ingresaUsuario("Ingrese su nombre de usuario")
console.log("Su nombre de usuario es",usuario);

//funcion para ingresar contraseña//
const ingreseContraseña = function (psw){
    const contraseña = prompt(psw);
    return contraseña;
}
const contraseña = ingreseContraseña("Ingrese su contraseña")

//funcion para validar contraseña//
function validarContraseña (contraseña){
    if (contraseña === "1234"){
        return true;
    }else{
        return false;
    }
};
//Validando contraseña//
if (validarContraseña(contraseña)) {
    alert("Contraseña Correcta")

//bienvenida del simulador//
    alert("Bienvenido al simulador ATM "+usuario+" Su contraseña "+ contraseña);
}else {
    alert("Contraseña Incorrecta. Acceso denegado")
};
console.log("Su contraseña es :",contraseña);


//funcion consultar saldo//
const consultarSaldo = (saldo) => {
    alert("Atención su saldo disponioble es :$"+saldo);
};

const depositarDinero = (saldo, deposito) => {
    return saldo+deposito;
};

//funcion menu//

function mostrarMenu (usuario) {
    return prompt(
        "Bienvenido" + usuario +
        "\nSeleccione una operación:" +
        "\n1. Consultar Saldo" +
        "\n2. Depositar Dinero" +
        "\n3. Salir"
    )
};
mostrarMenu()
//menu de operaciones con do while
if (validarContraseña(contraseña)) {

    alert("Contraseña correcta");
    alert("Bienvenido al simulador ATM " + usuario);
    do {
        opcion = mostrarMenu(usuario);

        switch (opcion) {

            case "1":
                consultarSaldo(saldo);
                break;

            case "2":
                const deposito = Number(prompt("Ingrese el monto a depositar"));
            //agregado con ayuda//
                if (Number.isFinite(deposito) && deposito > 0) {
                    saldo = depositarDinero(saldo, deposito);
                    alert("Depósito realizado correctamente");
                    consultarSaldo(saldo);
                } else {
                    alert("Monto incorrecto");
                }
                break;

            case "3":
            case null:
                alert("Gracias por utilizar el simulador ATM");
                break;

            default:
                alert("Opción incorrecta");
                break;
        };

    } while (opcion !== "3" && opcion !== null);

} else {
    alert("Contraseña incorrecta. Acceso denegado");
};

