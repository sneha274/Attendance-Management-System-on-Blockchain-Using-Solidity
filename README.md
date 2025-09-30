# Attendance Management System on Blockchain Using Solidity

A decentralized attendance management system built on Ethereum blockchain using Solidity smart contracts. This system allows administrators to manage student attendance records securely and transparently on the blockchain.

**Author**: Dharmendra Namdev

## Quick Start

1. Deploy the smart contract `Attendence.sol` on [Remix IDE](https://remix.ethereum.org/)
2. Update the contract address in `index.html`
3. Run a local server: `python -m http.server 8000 --bind 127.0.0.1`
4. Open `http://127.0.0.1:8000` in your browser with MetaMask connected

## Features

- **Decentralized Attendance Tracking**: Store attendance data on the Ethereum blockchain for immutability and transparency
- **Admin Management**: Add multiple administrators to manage the system
- **Student Management**: Add students with roll numbers and names
- **Attendance Recording**: Mark attendance for students in sessions
- **Attendance Viewing**: View historical attendance records for students
- **Session Management**: Create attendance sessions with date, teacher, subject, and total students
- **Modern Web Interface**: User-friendly web application with responsive design

## Technologies Used

- **Solidity**: Smart contract development
- **Web3.js**: Ethereum JavaScript API for blockchain interaction
- **HTML/CSS/JavaScript**: Frontend web application
- **jQuery**: JavaScript library for DOM manipulation
- **MetaMask**: Ethereum wallet for transaction signing

## Prerequisites

Before running this application, make sure you have:

1. **MetaMask Browser Extension**: Install MetaMask from https://metamask.io/
2. **Ethereum Test Network**: Set up MetaMask to connect to a test network (e.g., Sepolia, Goerli)
3. **Test Ether**: Obtain free test Ether from faucets for the chosen test network
4. **Web Browser**: Modern browser with Web3 support (Chrome, Firefox, etc.)

### Detailed Setup Guide

#### 1. Setting up MetaMask
- Install MetaMask extension from https://metamask.io/download/
- Create a new wallet or import existing one
- Set a strong password
- Save your seed phrase securely (never share it!)

#### 2. Connecting MetaMask to Sepolia Testnet
- Open MetaMask extension
- Click the network dropdown (shows "Ethereum Mainnet")
- Click "Add Network"
- Fill in Sepolia details:
  - Network Name: Sepolia
  - New RPC URL: https://rpc.sepolia.org
  - Chain ID: 11155111
  - Currency Symbol: ETH
  - Block Explorer URL: https://sepolia.etherscan.io
- Click "Save"

#### 3. Getting Free Test ETH (Sepolia Faucet)
- Go to https://sepoliafaucet.com/
- Connect your MetaMask wallet
- Request test ETH (usually 0.5 ETH per request)
- Wait a few minutes for the transaction to confirm
- Alternative faucets: https://faucet.sepolia.dev/ or https://sepolia-faucet.pk910.de/

#### 4. Connecting Remix IDE to MetaMask
- Go to https://remix.ethereum.org/
- Click on the "Deploy & Run Transactions" plugin (on the left sidebar)
- Under "Environment", select "Injected Provider - MetaMask"
- MetaMask will pop up asking to connect - click "Connect"
- Make sure MetaMask is set to Sepolia network

## Smart Contract

The system uses a Solidity smart contract (`Attendence.sol`) with the following functions:

- `addStudent(uint256 _rollno, string _name, uint256 _attendance)`: Add a new student
- `viewAttendance(uint256 _rollno)`: View attendance details for a student
- `addAttendance(uint256 _rollno)`: Increment attendance count for a student
- `addAdmin(address _adr)`: Add a new administrator

### Contract Deployment

1. Go to [Remix IDE](https://remix.ethereum.org/)
2. Create a new file named `Attendence.sol` and paste the contract code
3. In the compiler section (left sidebar), select:
   - Compiler: 0.8.0 or higher
   - Language: Solidity
4. Click "Compile Attendence.sol"
5. In "Deploy & Run Transactions":
   - Environment: "Injected Provider - MetaMask" (should be connected to Sepolia)
   - Click "Deploy"
6. MetaMask will pop up - confirm the transaction
7. Wait for deployment confirmation
8. Copy the deployed contract address (shown in Remix console)
9. Update the `address` variable in `index.html` (around line 18) with your contract address

## Installation & Setup

1. **Clone or Download** the project files
2. **Deploy Smart Contract**:
   - Open `Attendence.sol` in Remix IDE
   - Compile and deploy to Ethereum test network
   - Note the contract address
3. **Update Contract Address**:
   - Open `index.html`
   - Replace the `address` variable (line 18) with your deployed contract address
4. **Run the Application**:
   - Open `index.html` in your web browser
   - Make sure MetaMask is connected to the same network where you deployed the contract

## Usage

### 1. Setting up a Session
- Enter session details: Date, Teacher Name, Subject, Total Students
- Click "Save" to add students to the blockchain and generate the attendance table

### 2. Marking Attendance
- Use the attendance table to mark students as Present or Absent
- Click "Save" to record attendance on the blockchain

### 3. Viewing Records
- Click "Previous Records" to expand the records section
- Enter filter criteria (Teacher, Subject, Date) if needed
- Click "Next" to load and display attendance records

### 4. Admin Management
- Use the admin functions to add additional administrators (if implemented in the interface)

## File Structure

- `Attendence.sol`: Solidity smart contract
- `index.html`: Main web application interface
- `app.js`: Alternative JavaScript implementation (legacy)
- `BlockChainProjectDescription.pdf`: Detailed project documentation
- `README.md`: This file

## Security Notes

- This is a demonstration project for educational purposes
- Use only on test networks, not mainnet
- Ensure proper access controls in production deployments
- Smart contract has not been audited for security vulnerabilities

## Contributing

Contributions are welcome! Please feel free to submit pull requests or open issues for improvements.

## License

This project is open source and available under the MIT License.

## Contact

For questions or support, please refer to the original project documentation or contact the developer at dnamdev2020@gmail.com.

---

**Note**: Follow the detailed instructions in `BlockChainProjectDescription.pdf` for comprehensive guidance on various operations.
