import http from 'k6/http';
import { sleep, check } from 'k6';

// Define the API base URL
const BASE_URL = 'http://localhost:3000/api';

export const options = {
  stages: [
    { duration: '30s', target: 50 },
    { duration: '1m', target: 50 },
    { duration: '30s', target: 0 },
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'],
    http_req_failed: ['rate<0.01'],
  },
};

export default function () {
  // 1. Login to get a token
  const loginPayload = JSON.stringify({
    email: 'admin@demo.com',
    password: 'admin1234',
  });

  const loginHeaders = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const loginRes = http.post(`${BASE_URL}/usuarios/login`, loginPayload, loginHeaders);

  check(loginRes, {
    'Login successful (status 200)': (res) => res.status === 200,
    'Login response contains a token': (res) => res.json() && res.json().token,
  });

  const token = loginRes.json('token');
  if (!token) {
    console.error('Login failed, no token received.');
    return;
  }

  // Set up headers with the Bearer token for protected routes
  const protectedHeaders = {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
  };

  // 2. Escenario: Create a new patient
  const patientPayload = JSON.stringify({
    nombre: `paciente-${Math.floor(Math.random() * 10000)}`,
    apellido: 'Apellido',
    propietario: 'Juan Perez',
    telefono: '123456789',
    email: `test-${Math.floor(Math.random() * 10000)}@test.com`,
    direccion: 'Calle prueba 123', // <-- Corregido para que sea más corto (17 caracteres)
    ciudad: 'Quito',
    genero: 'masculino',
    fecha_nacimiento: '1990-01-01',
    cedula: `${Math.floor(Math.random() * 10000000000)}`,
    sintomas: 'Fiebre y dolor de cabeza.',
});

  const createPatientRes = http.post(`${BASE_URL}/pacientes`, patientPayload, protectedHeaders);
  check(createPatientRes, {
    'POST /pacientes is 201': (res) => res.status === 201,
  });

  // Get the ID of the newly created patient
  const id_paciente = createPatientRes.json('_id');
  if (!id_paciente) {
    console.error('Failed to create patient or get ID.');
    return;
  }

  // 3. Escenario: Create a new specialty
  const specialtyPayload = JSON.stringify({
    nombre: `especialidad-${Math.floor(Math.random() * 10000)}`,
    descripcion: 'Especialidad de prueba.',
  });

  const createSpecialtyRes = http.post(`${BASE_URL}/especialidades`, specialtyPayload, protectedHeaders);
  check(createSpecialtyRes, {
    'POST /especialidades is 201': (res) => res.status === 201,
  });

  // Get the ID of the newly created specialty
  const id_especialidad = createSpecialtyRes.json('_id');
  if (!id_especialidad) {
    console.error('Failed to create specialty or get ID.');
    return;
  }

  // 4. Escenario: Create a new appointment using the new IDs
  const citaPayload = JSON.stringify({
    codigo: `cita-${Math.floor(Math.random() * 10000)}`,
    descripcion: 'Descripción de la cita de prueba.',
    id_paciente: id_paciente,
    id_especialidad: id_especialidad,
  });

  const createCitaRes = http.post(`${BASE_URL}/citas`, citaPayload, protectedHeaders);
  check(createCitaRes, {
    'POST /citas is 201': (res) => res.status === 201,
  });
  
  // Pause to simulate realistic user behavior
  sleep(1);
}