require('dotenv').config();

const express = require('express');
const app = express();
const path = require('path');
const nodemailer = require('nodemailer');

const PORT = process.env.PORT || 3000;

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: false,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
    }
});

// Configurações do servidor
app.use(express.static('public'));
app.use(express.json());

// Rota inicial
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'contactform.html'));
});

// Rota para enviar e-mail
app.post('/send-email', async (req, res) => {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
        return res.status(400).json({
            status: 'error',
            message: 'Preencha todos os campos!'
        });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        return res.status(400).json({
            status: 'error',
            message: 'Digite um email válido!'
        });
    }

    try {
        await transporter.sendMail({
            from: process.env.EMAIL_FROM,
            to: process.env.EMAIL_TO,
            replyTo: email,
            subject: subject,
            text: `Nome: ${name}\nEmail: ${email}\nMensagem: ${message}`
        });

        res.status(200).json({
            status: 'success',
            message: 'E-mail enviado com sucesso!'
        });

    } catch (error) {
        console.error('Erro ao enviar e-mail:', error);

        res.status(500).json({
            status: 'error',
            message: 'Erro ao enviar o e-mail. Tente novamente.'
        });
    }
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor funcionando na porta ${PORT}`);
});