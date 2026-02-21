//acceso basico
let usuario1 = "alex";
let contrasena = 123;
const usuarioCorrecto = "alex";
const contrasenaCorrecta = 123;
let validar = usuario1=== "alex" & contrasena ==123;
console.log(validar);

// venta de producto
let disponiblidad = 5;
let existencia = true;
const ventaAprobada = disponiblidad>= 1 && existencia === true;
console.log(ventaAprobada);

//llegada de empleados

let asistencia = true;
let horaLlegada = 8;
const puedeRegistrarse = asistencia === true && horaLlegada >= 7 && horaLlegada <= 8 ;
console.log(puedeRegistrarse);

// obtener descuento
let clienteFrecuente = false;
let tieneCupon = true;
const obtieneDescuento = clienteFrecuente === true || tieneCupon === true;
console.log(obtieneDescuento);

//validar usuario
let edadUsuario = 17;
let aceptaTerminos = true;
const validar1 = edadUsuario >= 18 && aceptaTerminos === true;
console.log(validar1);

//validar intentos
let intentos = 0;
intentos ++;
intentos ++;
const validar2 = intentos < 3;
console.log(validar2);

// validar registarse

let horaEntrada = 9;
let horaRegistro = 8;
const validarRegistro = horaRegistro >= 8 && horaRegistro <=9;
console.log(validarRegistro);

// permitir acceso
let gerente = true;
let supervisor = false;
let autorizado = true;
const permitirAcceso = gerente || (supervisor && autorizado);
console.log(permitirAcceso);

// validar formulario
let formularioCompletado = true; 
let edad4 = 17;
const validar3 = formularioCompletado === true && edad4 > 17;
console.log(validar3);

// validar credito
let monto = 9000; 
let clienteCreditoActivo = true;
const compraAutorizada = clienteCreditoActivo === true && monto <= 10000;
console.log(compraAutorizada);

// validar cambios
let antiguedadEmpleadoMeses = 7; 
let CambiosTurno = 0;
const validarCambios = antiguedadEmpleadoMeses >= 6 && CambiosTurno < 1;
console.log(validarCambios);

// validar bono
let objetivosCumplidos = true;
let faltas = 0;
const recibeBono =objetivosCumplidos === true && faltas <1;
console.log(recibeBono);

// validar acceso
let empleadoActivo = true;
let EstaHorarioLaboral = true;
let TieneEmergencia = false;
const validarRemoto = empleadoActivo === true && (EstaHorarioLaboral === true || TieneEmergencia === true);
console.log(validarRemoto);

// validar caja
let totalIngresado = true;
let totalCalculado = true;
let incidencias = 0;
const puedeCerrar = totalCalculado === totalIngresado && (incidencias <1);
console.log(puedeCerrar);

// validar renovacion
let evaluacionAprobada = true;
let reportesDisciplinarios = 0;
const validarRenovacion = evaluacionAprobada === true && reportesDisciplinarios <1;
console.log(validarRenovacion);

//validar sistema
let usuario = "edwincAzz";
let contrasena2 = "reademption009";
let intentosrestantes = 3; 

let usuarioingresado = "edwincAzz";
let contrasenaingresada = "reademption009";
const validaringreso = intentosrestantes >= 1 && usuario === usuarioingresado && (contrasena2 === contrasenaingresada);
console.log(validaringreso);

//validar vacaciones
let diasDisponibles = 5;
let temporadaAlta = true;
let esGerente = false;
const validarVacaciones = diasDisponibles >= 1 && (temporadaAlta === false || esGerente === true);

//evaluacion de proveedor

let entregasAtiempo = 95
let reclamos = 5;
const evaluarProveedor = entregasAtiempo >= 95 && reclamos <3;
console.log(evaluarProveedor);

// validar pago
let monto1 = 50000;
let retencionFiscal = false;
let facturavalidada = true;
let rectificarmonto = 50000;
let montocoincide = monto1 === rectificarmonto;

const validarPago = facturavalidada === true && montocoincide === true && retencionFiscal === false;
console.log(validarPago);

// validar acceso
let rolUsuario = 'director';
let autenticacion1Aprobada = true;
let autenticacion2Aprobada = true;
let dobleautenticacionAprovada = autenticacion1Aprobada === true && autenticacion2Aprobada === true;
let sesionSospechosa = false;
const accesoPermitido = dobleautenticacionAprovada === true && sesionSospechosa === false && (rolUsuario === 'director' || rolUsuario ==='gerente');
console.log(accesoPermitido);