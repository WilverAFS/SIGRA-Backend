/* eslint-disable no-console, no-process-env */
import { createHash, randomUUID } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';

import { PrismaClient } from '@prisma/client';

import { hashPassword } from '../src/common/utils/password.utils.ts';

const prisma = new PrismaClient();

/** Contraseña única de las cuentas de demostración (contrato 5.2). */
const DEMO_PASSWORD = 'Demo2026!';

/**
 * Genera un PDF mínimo válido con una línea de texto. El contenido es solo
 * de demostración; el archivo real que descarga el usuario es este PDF.
 */
function demoPdf(linea: string): Buffer {
  const stream = `BT /F1 18 Tf 72 720 Td (${linea}) Tj ET`;
  const objetos = [
    '1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj',
    '2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj',
    '3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 612 792]/Contents 4 0 R/Resources<</Font<</F1 5 0 R>>>>>>endobj',
    `4 0 obj<</Length ${Buffer.byteLength(stream, 'latin1')}>>stream\n${stream}\nendstream\nendobj`,
    '5 0 obj<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>endobj',
  ];
  const cuerpo = `%PDF-1.4\n${objetos.join('\n')}\ntrailer<</Size 6/Root 1 0 R>>\n%%EOF`;
  return Buffer.from(cuerpo, 'latin1');
}

/**
 * Escribe el archivo de demostración en el directorio de subidas (el mismo
 * que usa la API) y devuelve los metadatos que calcula el backend.
 */
async function guardarArchivoDemo(
  nombreArchivo: string,
  contenido: Buffer,
): Promise<{ storagePath: string; fileSizeBytes: bigint; checksumSha256: string }> {
  const directorio = resolve(process.cwd(), process.env.UPLOAD_DIR ?? './storage/uploads');
  await mkdir(directorio, { recursive: true });
  const storagePath = join(directorio, `${randomUUID()}.pdf`);
  await writeFile(storagePath, contenido);
  return {
    storagePath,
    fileSizeBytes: BigInt(contenido.byteLength),
    checksumSha256: createHash('sha256').update(contenido).digest('hex'),
  };
}

async function main() {
  console.log('🌱 Iniciando el proceso de seeder para SIGRA...');

  // 1. Roles del Sistema
  console.log('Insertando roles...');
  await prisma.role.upsert({
    where: { name: 'ADMIN' },
    update: {},
    create: {
      name: 'ADMIN',
      description: 'Control total del sistema: gestión de institutos, carreras, materias, usuarios y auditoría',
    },
  });

  await prisma.role.upsert({
    where: { name: 'DOCENTE' },
    update: {},
    create: {
      name: 'DOCENTE',
      description: 'Consulta de retícula, creación y versionamiento de planeaciones docentes y materiales',
    },
  });

  await prisma.role.upsert({
    where: { name: 'ESTUDIANTE' },
    update: {},
    create: {
      name: 'ESTUDIANTE',
      description: 'Consulta y descarga de materiales educativos autorizados por asignatura',
    },
  });

  // 2. Instituto (Tecnológico de Oaxaca)
  console.log('Insertando instituto...');
  const institute = await prisma.institute.upsert({
    where: { code: '20DIT0002N' },
    update: {},
    create: {
      code: '20DIT0002N',
      name: 'Instituto Tecnológico de Oaxaca',
      shortName: 'ITO',
      city: 'Oaxaca de Juárez',
      state: 'Oaxaca',
    },
  });

  // 3. Carrera (Ingeniería en Sistemas Computacionales)
  console.log('Insertando carrera...');
  const career = await prisma.career.upsert({
    where: {
      instituteId_curriculumCode: {
        instituteId: institute.id,
        curriculumCode: 'ISIC-2010-224',
      },
    },
    update: {},
    create: {
      instituteId: institute.id,
      curriculumCode: 'ISIC-2010-224',
      name: 'Ingeniería en Sistemas Computacionales',
      shortName: 'ISC',
      totalSemesters: 9,
    },
  });

  // 4. Periodos Académicos
  console.log('Insertando periodos académicos...');
  await prisma.academicPeriod.upsert({
    where: { code: '2026-1' },
    update: {},
    create: {
      code: '2026-1',
      name: 'Enero - Junio 2026',
      startDate: new Date('2026-01-26'),
      endDate: new Date('2026-06-12'),
      isCurrent: false,
    },
  });

  const periodoVigente = await prisma.academicPeriod.upsert({
    where: { code: '2026-2' },
    update: {},
    create: {
      code: '2026-2',
      name: 'Agosto - Diciembre 2026',
      startDate: new Date('2026-08-24'),
      endDate: new Date('2026-12-11'),
      isCurrent: true,
    },
  });

  // 5. Materias de la retícula
  console.log('Insertando materias...');
  const subjectsData = [
    {
      code: 'AED-1286',
      name: 'Estructura de Datos',
      semester: 3,
      creditsTheory: 2,
      creditsPractice: 3,
      totalCredits: 5,
      syllabusSummary: 'Listas, pilas, colas, árboles, grafos y algoritmos de ordenamiento y búsqueda.',
    },
    {
      code: 'SCA-1025',
      name: 'Taller de Bases de Datos',
      semester: 5,
      creditsTheory: 1,
      creditsPractice: 3,
      totalCredits: 4,
      syllabusSummary: 'Lenguaje SQL, procedimientos almacenados, triggers, transacciones y seguridad.',
    },
    {
      code: 'DSD-2303',
      name: 'Desarrollo de Servicios Web',
      semester: 8,
      creditsTheory: 2,
      creditsPractice: 3,
      totalCredits: 5,
      syllabusSummary: 'Arquitecturas REST/SOAP, autenticación JWT, caché distribuido, colas de mensajes y despliegue.',
    },
  ];

  const subjects: Record<string, { id: number }> = {};
  for (const subj of subjectsData) {
    subjects[subj.code] = await prisma.subject.upsert({
      where: {
        careerId_code: {
          careerId: career.id,
          code: subj.code,
        },
      },
      update: {},
      create: {
        careerId: career.id,
        ...subj,
      },
    });
  }

  // 6. Usuarios de demostración (cuentas ficticias, una por rol).
  // Contraseña de todas: Demo2026! — solo para demostración, no usar en producción.
  console.log('Insertando usuarios de demostración...');
  const roles = await prisma.role.findMany();
  const roleId = (nombre: string): number => {
    const rol = roles.find((r) => r.name === nombre);
    if (!rol) throw new Error(`Rol no encontrado en el seeder: ${nombre}`);
    return rol.id;
  };
  const passwordHash = await hashPassword(DEMO_PASSWORD);
  const usuariosDemo = [
    {
      institutionalId: '20260001',
      firstName: 'Ana María',
      lastName: 'Torres Vega',
      email: 'admin@sigra.demo',
      roleId: roleId('ADMIN'),
    },
    {
      institutionalId: '20260002',
      firstName: 'Carlos',
      lastName: 'Méndez Ruiz',
      email: 'carlos.mendez@sigra.demo',
      roleId: roleId('DOCENTE'),
    },
    {
      institutionalId: '20260003',
      firstName: 'Laura',
      lastName: 'Gómez Sánchez',
      email: 'laura.gomez@sigra.demo',
      roleId: roleId('DOCENTE'),
    },
    {
      institutionalId: '20260004',
      firstName: 'Jorge',
      lastName: 'Ramírez López',
      email: 'jorge.ramirez@sigra.demo',
      roleId: roleId('ESTUDIANTE'),
    },
    {
      institutionalId: '20260005',
      firstName: 'María Fernanda',
      lastName: 'Ortiz Cruz',
      email: 'maria.ortiz@sigra.demo',
      roleId: roleId('ESTUDIANTE'),
    },
  ];
  const usuarios: Record<string, { id: number }> = {};
  for (const u of usuariosDemo) {
    usuarios[u.email] = await prisma.user.upsert({
      where: { email: u.email },
      update: {},
      create: {
        ...u,
        instituteId: institute.id,
        careerId: career.id,
        passwordHash,
        isActive: true,
      },
    });
  }

  // 7. Asignaciones de demostración (periodo vigente 2026-2).
  console.log('Insertando asignaciones de demostración...');
  const asignacionesDemo = [
    { subjectCode: 'AED-1286', teacherEmail: 'carlos.mendez@sigra.demo', groupCode: 'G1' },
    { subjectCode: 'SCA-1025', teacherEmail: 'carlos.mendez@sigra.demo', groupCode: 'G1' },
    { subjectCode: 'DSD-2303', teacherEmail: 'laura.gomez@sigra.demo', groupCode: 'G1' },
  ];
  for (const a of asignacionesDemo) {
    const existente = await prisma.subjectAssignment.findFirst({
      where: {
        subjectId: subjects[a.subjectCode].id,
        teacherId: usuarios[a.teacherEmail].id,
        academicPeriodId: periodoVigente.id,
        groupCode: a.groupCode,
      },
    });
    if (!existente) {
      await prisma.subjectAssignment.create({
        data: {
          subjectId: subjects[a.subjectCode].id,
          teacherId: usuarios[a.teacherEmail].id,
          academicPeriodId: periodoVigente.id,
          groupCode: a.groupCode,
          assignedBy: usuarios['admin@sigra.demo'].id,
        },
      });
    }
  }

  // 8. Materiales de demostración (con archivos PDF reales en el storage).
  console.log('Insertando materiales de demostración...');
  const materialesDemo = [
    {
      subjectCode: 'AED-1286',
      authorEmail: 'carlos.mendez@sigra.demo',
      title: 'Planeación didáctica — Estructura de Datos',
      description: 'Planeación del curso de Estructura de Datos para el periodo 2026-2.',
      materialType: 'PLANEACION',
      visibility: 'ESTUDIANTES_Y_DOCENTES',
      versiones: [{ fileName: 'planeacion-estructura-datos.pdf', changelog: null as string | null }],
    },
    {
      subjectCode: 'AED-1286',
      authorEmail: 'carlos.mendez@sigra.demo',
      title: 'Apuntes: Listas, pilas y colas',
      description: 'Apuntes de la unidad 1 con ejemplos de listas, pilas y colas.',
      materialType: 'APUNTE',
      visibility: 'ESTUDIANTES_Y_DOCENTES',
      versiones: [
        { fileName: 'apuntes-listas-pilas-colas-v1.pdf', changelog: null as string | null },
        { fileName: 'apuntes-listas-pilas-colas-v2.pdf', changelog: 'Se corrigen los ejemplos del capítulo 2.' },
      ],
    },
    {
      subjectCode: 'DSD-2303',
      authorEmail: 'laura.gomez@sigra.demo',
      title: 'Temario — Desarrollo de Servicios Web',
      description: 'Temario oficial de la materia para el periodo 2026-2.',
      materialType: 'TEMARIO',
      visibility: 'ESTUDIANTES_Y_DOCENTES',
      versiones: [{ fileName: 'temario-desarrollo-servicios-web.pdf', changelog: null as string | null }],
    },
    {
      subjectCode: 'SCA-1025',
      authorEmail: 'carlos.mendez@sigra.demo',
      title: 'Práctica 1 — Consultas SQL',
      description: 'Práctica de consultas SELECT, JOIN y funciones de agregación.',
      materialType: 'PRACTICA',
      visibility: 'ESTUDIANTES_Y_DOCENTES',
      versiones: [{ fileName: 'practica-1-consultas-sql.pdf', changelog: null as string | null }],
    },
    {
      subjectCode: 'DSD-2303',
      authorEmail: 'laura.gomez@sigra.demo',
      title: 'Diapositivas: Arquitectura REST',
      description: 'Diapositivas de la unidad 2, solo para docentes.',
      materialType: 'DIAPOSITIVA',
      visibility: 'SOLO_DOCENTES',
      versiones: [{ fileName: 'diapositivas-arquitectura-rest.pdf', changelog: null as string | null }],
    },
  ];
  for (const m of materialesDemo) {
    const existente = await prisma.material.findFirst({
      where: { subjectId: subjects[m.subjectCode].id, title: m.title },
    });
    if (existente) continue;
    const material = await prisma.material.create({
      data: {
        subjectId: subjects[m.subjectCode].id,
        authorId: usuarios[m.authorEmail].id,
        academicPeriodId: periodoVigente.id,
        title: m.title,
        description: m.description,
        materialType: m.materialType,
        visibility: m.visibility,
        currentVersion: m.versiones.length,
        isApproved: true,
      },
    });
    for (const [i, v] of m.versiones.entries()) {
      const archivo = await guardarArchivoDemo(v.fileName, demoPdf(`Material de demostración - SIGRA (${v.fileName})`));
      await prisma.materialVersion.create({
        data: {
          materialId: material.id,
          versionNumber: i + 1,
          originalFileName: v.fileName,
          storagePath: archivo.storagePath,
          mimeType: 'application/pdf',
          fileSizeBytes: archivo.fileSizeBytes,
          checksumSha256: archivo.checksumSha256,
          changelog: v.changelog,
          uploadedBy: usuarios[m.authorEmail].id,
        },
      });
    }
  }

  console.log('✅ ¡Base de datos poblada exitosamente con el seeder!');
  console.log('👤 Cuentas de demostración (contraseña Demo2026!): admin@sigra.demo, carlos.mendez@sigra.demo, laura.gomez@sigra.demo, jorge.ramirez@sigra.demo, maria.ortiz@sigra.demo');
}

main()
  .catch((e) => {
    console.error('❌ Error durante la ejecución del seeder:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
