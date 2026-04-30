const pool = require('../config/db');

exports.getProgress = async (req, res) => {
    try {
        const userId = req.user ? req.user.id : 1;

        const [rows] = await pool.query(
            'SELECT * FROM progreso_nivel0 WHERE user_id = ?',
            [userId]
        );

        if (rows.length === 0) {
            return res.status(404).json({ message: 'Progreso no encontrado' });
        }

        const progreso = rows[0];

        const totalSteps = 8;
        const completedSteps =
            Number(progreso.credenciales) +
            Number(progreso.fp_distancia) +
            Number(progreso.correo) +
            Number(progreso.microsoft365) +
            Number(progreso.asignaturas) +
            Number(progreso.calendario) +
            Number(progreso.convocatorias) +
            Number(progreso.becas);

        const percentage = Math.round((completedSteps / totalSteps) * 100);

        res.json({ progreso, percentage });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al obtener progreso' });
    }
};

exports.updateStep = async (req, res) => {
    try {
        const userId = req.user.id;
        const { step } = req.body;

        const allowedSteps = [
            'credenciales',
            'fp_distancia',
            'correo',
            'microsoft365',
            'asignaturas',
            'calendario',
            'convocatorias',
            'becas'
        ];

        if (!allowedSteps.includes(step)) {
            return res.status(400).json({ message: 'Paso no válido' });
        }

        await pool.query(
            `UPDATE progreso_nivel0 SET ${step} = true WHERE user_id = ?`,
            [userId]
        );

        const [rows] = await pool.query(
            'SELECT * FROM progreso_nivel0 WHERE user_id = ?',
            [userId]
        );

        const progreso = rows[0];

        const totalSteps = 8;
        const completedSteps =
            Number(progreso.credenciales) +
            Number(progreso.fp_distancia) +
            Number(progreso.correo) +
            Number(progreso.microsoft365) +
            Number(progreso.asignaturas) +
            Number(progreso.calendario) +
            Number(progreso.convocatorias) +
            Number(progreso.becas);

        const percentage = Math.round((completedSteps / totalSteps) * 100);

        res.json({
            message: 'Progreso actualizado correctamente',
            progreso,
            percentage
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al actualizar progreso' });
    }
};

exports.resetProgress = async (req, res) => {
    try {
        const userId = req.user.id;

        await pool.query(
            `UPDATE progreso_nivel0
             SET credenciales = false,
                 fp_distancia = false,
                 correo = false,
                 microsoft365 = false,
                 asignaturas = false,
                 calendario = false,
                 convocatorias = false,
                 becas = false
             WHERE user_id = ?`,
            [userId]
        );

        const [rows] = await pool.query(
            'SELECT * FROM progreso_nivel0 WHERE user_id = ?',
            [userId]
        );

        const progreso = rows[0];

        res.json({
            message: 'Progreso reiniciado correctamente',
            progreso,
            percentage: 0
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al reiniciar progreso' });
    }
};