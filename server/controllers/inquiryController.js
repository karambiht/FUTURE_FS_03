import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

// Resolve directory name in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Define absolute path to inquiries.json file
const DATA_FILE_PATH = path.join(__dirname, '../data/inquiries.json');

/**
 * Helper helper to read inquiries from the local JSON file.
 * Returns an array of inquiries. Automatically creates/initializes the file if missing.
 */
const readInquiriesFromFile = async () => {
  try {
    // Check if directory exists; if not, create it
    const dir = path.dirname(DATA_FILE_PATH);
    await fs.mkdir(dir, { recursive: true });

    // Read the file contents
    const fileData = await fs.readFile(DATA_FILE_PATH, 'utf-8');
    
    // Parse JSON. If empty or invalid, return empty array
    return JSON.parse(fileData || '[]');
  } catch (error) {
    // If file does not exist (ENOENT), return empty array
    if (error.code === 'ENOENT') {
      return [];
    }
    console.error('Error reading inquiries file, resetting to empty array:', error.message);
    return [];
  }
};

/**
 * Helper to write inquiries array back to the local JSON file.
 */
const writeInquiriesToFile = async (inquiries) => {
  const dir = path.dirname(DATA_FILE_PATH);
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(DATA_FILE_PATH, JSON.stringify(inquiries, null, 2), 'utf-8');
};

/**
 * @desc    Create a new contact inquiry
 * @route   POST /api/inquiries
 * @access  Public
 */
export const createInquiry = async (req, res) => {
  try {
    const { name, email, phone, program, message } = req.body;

    // Validate required fields
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        error: 'Please provide name, email, and message.',
      });
    }

    // Basic email validation
    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        error: 'Please provide a valid email address.',
      });
    }

    // Read existing inquiries
    const inquiries = await readInquiriesFromFile();

    // Create a new inquiry object
    const newInquiry = {
      id: Date.now().toString(36) + Math.random().toString(36).substring(2, 7),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone ? phone.trim() : '',
      program: program ? program.trim() : 'General Inquiry',
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };

    // Append to array and save to file
    inquiries.push(newInquiry);
    await writeInquiriesToFile(inquiries);

    res.status(201).json({
      success: true,
      message: 'Inquiry submitted successfully!',
      data: newInquiry,
    });
  } catch (error) {
    console.error('Error in createInquiry:', error);
    res.status(500).json({
      success: false,
      error: 'Server Error. Failed to save inquiry.',
    });
  }
};

/**
 * @desc    Get all inquiries
 * @route   GET /api/inquiries
 * @access  Public
 */
export const getInquiries = async (req, res) => {
  try {
    const inquiries = await readInquiriesFromFile();

    // Sort inquiries by creation date in descending order (latest first)
    const sortedInquiries = [...inquiries].sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );

    res.status(200).json({
      success: true,
      count: sortedInquiries.length,
      data: sortedInquiries,
    });
  } catch (error) {
    console.error('Error in getInquiries:', error);
    res.status(500).json({
      success: false,
      error: 'Server Error. Failed to retrieve inquiries.',
    });
  }
};
