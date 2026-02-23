import * as yup from 'yup';

export const simulationSchema = yup.object({
    name: yup.string().required('Simulation name is required'),
    hydrocarbonBiodegradation: yup.object({
        oilConcentration: yup.number().min(0).max(1000).required(),
        nitrateLevel: yup.number().min(0).max(100).required(),
        sulfateLevel: yup.number().min(0).max(500).required(),
        temperature: yup.number().min(0).max(120).required(),
    }),
    reservoirSouring: yup.object({
        sulfateConcentration: yup.number().min(0).max(1000).required(),
        srBActivity: yup.number().min(0).max(10).required(),
        initialH2S: yup.number().min(0).max(500).required(),
    }),
    microbialCorrosion: yup.object({
        phLevel: yup.number().min(1).max(14).required(),
        flowVelocity: yup.number().min(0).max(10).required(),
        microbialCount: yup.number().min(0).max(1000000).required(),
    }),
    waterTreatment: yup.object({
        biocideConcentration: yup.number().min(0).max(1000).required(),
        contactTime: yup.number().min(0).max(24).required(),
        efficiency: yup.number().min(0).max(100).required(),
    }),
});

export type SimulationFormValues = yup.InferType<typeof simulationSchema>;
