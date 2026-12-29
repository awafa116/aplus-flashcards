// One entry per acronym. "answer" is the correct option; the app shuffles the options.
const CARDS = [
{
  "acronym": "AAA",
  "name": "Authentication, Authorization, and Accounting",
  "description": "A security framework that checks who you are, decides what you're allowed to do, and records what you did. Networks use it to control and track logins to Wi-Fi, VPNs, and network equipment.",
  "questions": [
    {
      "q": "A user signs in successfully but gets \"access denied\" when opening the payroll share. Which part of AAA is blocking the user?",
      "answer": "Authorization",
      "wrong": [
        "Authentication",
        "Accounting",
        "Auditing"
      ],
      "why": "Authentication already succeeded. Authorization decides what a signed-in user may access."
    },
    {
      "q": "A company wants to centralize AAA for users connecting to its enterprise Wi-Fi. Which server type should be deployed?",
      "answer": "RADIUS",
      "wrong": [
        "DHCP",
        "Syslog",
        "Proxy"
      ],
      "why": "RADIUS is the standard AAA server for enterprise Wi-Fi (802.1X) and VPN logins."
    },
    {
      "q": "A manager asks for a record of when a technician logged in to a switch and which commands were run. Which AAA function provides this?",
      "answer": "Accounting",
      "wrong": [
        "Authorization",
        "Authentication",
        "Availability"
      ],
      "why": "Accounting logs who did what, and when."
    }
  ]
},
{
  "acronym": "ACL",
  "name": "Access Control List",
  "description": "A list of rules saying who or what is allowed or denied. Routers and firewalls use ACLs to filter traffic, and file systems use them to set permissions on files and folders.",
  "questions": [
    {
      "q": "A technician must stop one subnet from reaching a server while leaving other traffic alone. What should be configured on the router?",
      "answer": "An ACL",
      "wrong": [
        "A DHCP scope",
        "Port forwarding",
        "A DNS record"
      ],
      "why": "Router ACLs permit or deny traffic by address, protocol, and port."
    },
    {
      "q": "A packet reaches a typical firewall ACL and matches none of the listed rules. What normally happens to it?",
      "answer": "It is dropped by an implicit deny",
      "wrong": [
        "It is permitted and logged",
        "It is returned to the first rule",
        "It is sent to the DNS server"
      ],
      "why": "Most ACLs end with an unseen \"deny everything else\" rule."
    },
    {
      "q": "An ACL has \"deny all\" as rule 1 and \"permit HTTPS\" as rule 2. Users cannot browse secure sites. Why?",
      "answer": "Rules are read top down and the first match wins",
      "wrong": [
        "HTTPS cannot be filtered by an ACL",
        "Permit rules only apply to UDP",
        "The ACL needs a DNS entry"
      ],
      "why": "The deny rule matches first, so the permit rule is never reached. Specific rules go above general ones."
    }
  ]
},
{
  "acronym": "ADF",
  "name": "Automatic Document Feeder",
  "description": "The tray on top of a printer or scanner that pulls in a stack of pages one at a time. It lets you scan, copy, or fax many pages without placing each one on the glass.",
  "questions": [
    {
      "q": "Copies made through the ADF have a thin vertical line, but copies made from the flatbed glass are clean. What should be done first?",
      "answer": "Clean the narrow ADF scanning glass",
      "wrong": [
        "Replace the fuser",
        "Replace the toner cartridge",
        "Reinstall the driver"
      ],
      "why": "Pages from the ADF pass over a small strip of glass. Dirt there makes a line down every page."
    },
    {
      "q": "A multifunction printer often pulls several pages at once when scanning a stack. Which part is most likely worn?",
      "answer": "ADF separation pad or rollers",
      "wrong": [
        "Transfer belt",
        "Fuser assembly",
        "Flatbed lamp"
      ],
      "why": "The pickup rollers and separation pad make sure only one sheet feeds at a time."
    },
    {
      "q": "An office needs to scan 40-page contracts quickly. Which feature should its new MFP have?",
      "answer": "An ADF",
      "wrong": [
        "A duplexing assembly for printing",
        "A larger paper tray",
        "A higher print resolution"
      ],
      "why": "An ADF feeds a whole stack for scanning. The other options affect printing only."
    }
  ]
},
{
  "acronym": "AES",
  "name": "Advanced Encryption Standard",
  "description": "A strong, fast method of scrambling data so only someone with the key can read it. It protects WPA2 and WPA3 Wi-Fi, encrypted drives, and VPNs.",
  "questions": [
    {
      "q": "A technician is configuring WPA2 on an access point and can choose TKIP or AES. Which is the best choice, and why?",
      "answer": "AES, because it is stronger",
      "wrong": [
        "TKIP, because it is newer",
        "TKIP, because it uses longer keys",
        "AES, because it needs no key"
      ],
      "why": "TKIP is an old, deprecated stopgap. AES is the secure option."
    },
    {
      "q": "Which type of encryption is AES?",
      "answer": "Symmetric",
      "wrong": [
        "Asymmetric",
        "Hashing",
        "Steganography"
      ],
      "why": "AES uses the same key to encrypt and decrypt, which makes it symmetric."
    },
    {
      "q": "What are the valid AES key lengths?",
      "answer": "128, 192, and 256 bits",
      "wrong": [
        "40 and 104 bits",
        "56 and 112 bits",
        "1024 and 2048 bits"
      ],
      "why": "AES supports 128-, 192-, and 256-bit keys. 1024 and 2048 are typical RSA sizes."
    }
  ]
},
{
  "acronym": "AMD",
  "name": "Advanced Micro Devices, Inc.",
  "description": "A company that makes processors (Ryzen, EPYC) and graphics chips (Radeon). It is Intel's main rival in PC processors, and its CPUs need motherboards with a matching AMD socket.",
  "questions": [
    {
      "q": "A customer buys an AMD Ryzen CPU and an Intel-chipset motherboard. What will happen?",
      "answer": "The CPU will not fit the socket",
      "wrong": [
        "It will work after a BIOS update",
        "It will run at half speed",
        "It will work only with ECC RAM"
      ],
      "why": "AMD and Intel use different sockets and chipsets, so they are not interchangeable."
    },
    {
      "q": "A technician needs hardware virtualization on an AMD system. Which BIOS/UEFI setting should be enabled?",
      "answer": "AMD-V (SVM)",
      "wrong": [
        "VT-x",
        "Hyper-Threading",
        "Secure Boot"
      ],
      "why": "AMD-V, often labelled SVM Mode, is AMD's version. VT-x is Intel's."
    },
    {
      "q": "Which socket style has the pins on the CPU itself, as used by AMD's AM4 processors?",
      "answer": "PGA",
      "wrong": [
        "LGA",
        "BGA",
        "DIMM"
      ],
      "why": "Pin grid array (PGA) CPUs carry the pins. In LGA, the pins are in the motherboard socket."
    }
  ]
},
{
  "acronym": "AP",
  "name": "Access Point",
  "description": "A device that lets wireless devices join a wired network. It connects to a switch by cable and broadcasts Wi-Fi to laptops and phones nearby.",
  "questions": [
    {
      "q": "Users in a far corner of an office have weak Wi-Fi, and Ethernet drops are available there. What is the best fix?",
      "answer": "Install another AP in that area",
      "wrong": [
        "Replace the DHCP server",
        "Change the SSID name",
        "Install a new firewall"
      ],
      "why": "A wired AP near the users provides strong coverage without the speed loss of a wireless repeater."
    },
    {
      "q": "Three nearby 2.4 GHz access points interfere with each other. Which channels should they use?",
      "answer": "1, 6, and 11",
      "wrong": [
        "1, 2, and 3",
        "2, 4, and 8",
        "5, 6, and 7"
      ],
      "why": "In 2.4 GHz, only channels 1, 6, and 11 do not overlap."
    },
    {
      "q": "An AP is mounted on a ceiling with no outlet nearby. How can it be powered most easily?",
      "answer": "Over its Ethernet cable from a PoE switch",
      "wrong": [
        "From a USB port on the nearest PC",
        "Through a KVM switch",
        "From a patch panel with no switch"
      ],
      "why": "PoE sends power and data over the same network cable."
    }
  ]
},
{
  "acronym": "APFS",
  "name": "Apple File System",
  "description": "The file system modern Macs, iPhones, and iPads use to organize files on storage. It is built for SSDs and supports encryption and snapshots.",
  "questions": [
    {
      "q": "A technician is erasing an SSD to reinstall a current version of macOS. Which file system should be chosen?",
      "answer": "APFS",
      "wrong": [
        "NTFS",
        "ext4",
        "FAT32"
      ],
      "why": "APFS has been the default macOS file system since High Sierra (10.13)."
    },
    {
      "q": "A user plugs an APFS-formatted external drive into a Windows PC. What is the expected result?",
      "answer": "Windows cannot read it without extra software",
      "wrong": [
        "Windows opens it read-only",
        "Windows converts it to NTFS",
        "Windows opens it normally"
      ],
      "why": "Windows has no built-in APFS support. exFAT is the usual choice for sharing between the two."
    },
    {
      "q": "Which older Apple file system did APFS replace?",
      "answer": "HFS+",
      "wrong": [
        "XFS",
        "ReFS",
        "exFAT"
      ],
      "why": "HFS+ (Mac OS Extended) was the default before APFS."
    }
  ]
},
{
  "acronym": "APIPA",
  "name": "Automatic Private Internet Protocol Addressing",
  "description": "A backup address (169.254.x.x) that a computer gives itself when it can't reach a DHCP server. Seeing one is a clue that DHCP or the network connection has a problem.",
  "questions": [
    {
      "q": "A PC cannot reach the internet, and ipconfig shows 169.254.10.5. What is the most likely cause?",
      "answer": "The PC could not contact a DHCP server",
      "wrong": [
        "The DNS server is down",
        "The default gateway is overloaded",
        "The PC has a duplicate static IP"
      ],
      "why": "A 169.254.x.x address means that no DHCP server answered."
    },
    {
      "q": "Two PCs on the same switch both have APIPA addresses. What can they do?",
      "answer": "Communicate with each other only",
      "wrong": [
        "Browse the internet",
        "Reach servers on other subnets",
        "Nothing at all"
      ],
      "why": "APIPA addresses work on the local segment only, because they have no default gateway."
    },
    {
      "q": "After the DHCP server is repaired, which command gets a PC a proper address immediately?",
      "answer": "ipconfig /renew",
      "wrong": [
        "ipconfig /flushdns",
        "netstat -r",
        "nslookup"
      ],
      "why": "ipconfig /renew asks the DHCP server for a new lease."
    }
  ]
},
{
  "acronym": "ARM",
  "name": "Advanced RISC [Reduced Instruction Set Computer] Machine",
  "description": "A processor design that uses simple instructions to save power. It runs nearly all phones and tablets, plus Apple silicon Macs and some Windows laptops.",
  "questions": [
    {
      "q": "Why are ARM processors so common in smartphones and tablets?",
      "answer": "They are power efficient and run cool",
      "wrong": [
        "They run x86 software natively",
        "They use removable sockets",
        "They need active cooling"
      ],
      "why": "Low power use means longer battery life and no fan."
    },
    {
      "q": "A user's older x64 Windows driver will not install on an ARM-based Windows laptop. Why?",
      "answer": "Drivers must be built for ARM",
      "wrong": [
        "The laptop has too little RAM",
        "ARM devices cannot use drivers",
        "The driver needs a TPM"
      ],
      "why": "Windows on ARM can emulate many x64 apps, but drivers must be native ARM code."
    },
    {
      "q": "Which of these computers uses an ARM-based processor?",
      "answer": "A MacBook with an Apple M-series chip",
      "wrong": [
        "A desktop with an Intel Core i7",
        "A PC with an AMD Ryzen 5",
        "A server with an Intel Xeon"
      ],
      "why": "Apple's M-series chips are ARM based. The others use x86/x64."
    }
  ]
},
{
  "acronym": "ATX",
  "name": "Advanced Technology Extended",
  "description": "The standard size and layout for full-size desktop motherboards, cases, and power supplies. It makes sure that the board, case, and power supply all fit together.",
  "questions": [
    {
      "q": "Which connector supplies main power to a modern ATX motherboard?",
      "answer": "24-pin",
      "wrong": [
        "8-pin EPS",
        "4-pin Molex",
        "6-pin PCIe"
      ],
      "why": "The 24-pin connector is the main one. The 4/8-pin EPS lead feeds the CPU."
    },
    {
      "q": "A customer wants the most expansion slots in a standard desktop. Which motherboard form factor should be recommended?",
      "answer": "ATX",
      "wrong": [
        "microATX",
        "Mini-ITX",
        "Nano-ITX"
      ],
      "why": "Of these, ATX is the largest and has room for up to seven slots."
    },
    {
      "q": "Which smaller motherboard will mount in a standard ATX case?",
      "answer": "microATX",
      "wrong": [
        "Only another ATX board",
        "Only laptop boards",
        "None"
      ],
      "why": "microATX shares some ATX mounting holes, so ATX cases accept it."
    }
  ]
},
{
  "acronym": "AUP",
  "name": "Acceptable Use Policy",
  "description": "A document of rules on how people may use a company's computers, network, and internet. Employees usually sign it before they get access.",
  "questions": [
    {
      "q": "An employee is running a personal cryptocurrency miner on a work PC. Which document most likely forbids this?",
      "answer": "AUP",
      "wrong": [
        "SLA",
        "EULA",
        "SDS"
      ],
      "why": "The AUP states what company equipment may and may not be used for."
    },
    {
      "q": "When should a new employee normally agree to the AUP?",
      "answer": "Before being given system access",
      "wrong": [
        "After the first security incident",
        "When leaving the company",
        "Only when working remotely"
      ],
      "why": "Signing it during onboarding means the rules are known before access begins."
    },
    {
      "q": "A technician finds a possible AUP violation while repairing a user's PC. What should the technician do?",
      "answer": "Report it through the proper channel",
      "wrong": [
        "Confront the user in public",
        "Delete the material",
        "Ignore it"
      ],
      "why": "Follow policy: report to the right person and preserve the evidence."
    }
  ]
},
{
  "acronym": "BEC",
  "name": "Business Email Compromise",
  "description": "A scam in which an attacker uses a hacked or fake business email account to trick staff. The goal is usually to get money sent or private data shared.",
  "questions": [
    {
      "q": "Accounting gets an urgent email, apparently from the CEO, asking for a wire transfer to a new account. What is this most likely?",
      "answer": "BEC",
      "wrong": [
        "DDoS",
        "A brute-force attack",
        "Shoulder surfing"
      ],
      "why": "Impersonating an executive to redirect money is classic business email compromise."
    },
    {
      "q": "What is the best way to check a suspicious emailed request to change a vendor's bank details?",
      "answer": "Call the vendor on a known number",
      "wrong": [
        "Reply to the email",
        "Call the number in the email",
        "Click the link to verify"
      ],
      "why": "Use a separate, trusted channel. The attacker may control anything in the message."
    },
    {
      "q": "Which control best reduces the risk of an attacker taking over a real mailbox with a stolen password?",
      "answer": "MFA",
      "wrong": [
        "A larger mailbox quota",
        "Disk defragmentation",
        "A screen lock timeout"
      ],
      "why": "With MFA, the password alone is not enough to sign in."
    }
  ]
},
{
  "acronym": "BIOS",
  "name": "Basic Input/Output System",
  "description": "Built-in motherboard software that starts the computer, checks the hardware, and hands over to the operating system. UEFI has replaced it on modern PCs, though people still say \"BIOS\".",
  "questions": [
    {
      "q": "A PC always tries to start from a USB stick instead of its SSD. What should be changed in the BIOS?",
      "answer": "The boot order",
      "wrong": [
        "The CPU voltage",
        "The fan curve",
        "The system date"
      ],
      "why": "Boot order sets which device the computer tries first."
    },
    {
      "q": "A new CPU is supported by a motherboard only with the latest firmware. What should be done before installing it?",
      "answer": "Update the BIOS",
      "wrong": [
        "Replace the CMOS battery",
        "Reinstall Windows",
        "Format the drive"
      ],
      "why": "A BIOS/UEFI update adds support for newer CPUs. Do it while the old CPU still works."
    },
    {
      "q": "What is the biggest danger while a BIOS update is running?",
      "answer": "Losing power",
      "wrong": [
        "Having a monitor connected",
        "Having too much RAM",
        "Using a wired keyboard"
      ],
      "why": "An interrupted flash can leave the motherboard unable to boot."
    }
  ]
},
{
  "acronym": "BNC",
  "name": "Bayonet Neill-Concelman",
  "description": "A round connector for coaxial cable that locks with a push and a quarter turn. It is used on CCTV, professional video, and very old Ethernet networks.",
  "questions": [
    {
      "q": "Which connector is attached with a push and a twist?",
      "answer": "BNC",
      "wrong": [
        "F-type",
        "RJ45",
        "LC"
      ],
      "why": "BNC uses a bayonet lock. An F-type connector screws on."
    },
    {
      "q": "Which type of cable uses BNC connectors?",
      "answer": "Coaxial",
      "wrong": [
        "Cat 6",
        "Single-mode fiber",
        "Telephone"
      ],
      "why": "BNC terminates coaxial cable."
    },
    {
      "q": "A technician is replacing an older analog security camera system. Which connector is most likely on the camera's video cable?",
      "answer": "BNC",
      "wrong": [
        "SC",
        "RJ11",
        "DB-9"
      ],
      "why": "Analog CCTV cameras typically send video over coax with BNC connectors."
    }
  ]
},
{
  "acronym": "BSOD",
  "name": "Blue Screen of Death",
  "description": "The error screen Windows shows when it hits a problem so serious that it must stop. It includes a stop code that helps you find the cause, often a bad driver or failing hardware.",
  "questions": [
    {
      "q": "A PC began to show a BSOD right after new RAM was installed. What should be done first?",
      "answer": "Reseat or remove the new RAM",
      "wrong": [
        "Replace the motherboard",
        "Reinstall Windows",
        "Replace the monitor"
      ],
      "why": "Start with the most recent change. Bad or badly seated RAM is a common cause."
    },
    {
      "q": "Which information on a BSOD is most useful for research?",
      "answer": "The stop code",
      "wrong": [
        "The screen color",
        "The time shown",
        "The Windows wallpaper"
      ],
      "why": "The stop code, such as MEMORY_MANAGEMENT, points to the likely cause."
    },
    {
      "q": "Windows shows a BSOD after a graphics driver update and will not load normally. What is the best next step?",
      "answer": "Start in Safe Mode and roll back the driver",
      "wrong": [
        "Replace the SSD",
        "Flash the router",
        "Disable the TPM"
      ],
      "why": "Safe Mode loads basic drivers only, so the faulty one can be rolled back."
    }
  ]
},
{
  "acronym": "BYOD",
  "name": "Bring Your Own Device",
  "description": "A policy that lets employees use their own phones, tablets, or laptops for work. It saves money but needs security rules to protect company data.",
  "questions": [
    {
      "q": "A company allows personal phones to access work email. What should it use to enforce screen locks and wipe company data?",
      "answer": "MDM",
      "wrong": [
        "KVM",
        "NTP",
        "RAID"
      ],
      "why": "Mobile device management enforces policy, even on personally owned devices."
    },
    {
      "q": "An employee with a BYOD phone resigns. What is the best way to remove company data?",
      "answer": "Selectively wipe the work profile",
      "wrong": [
        "Factory reset the phone",
        "Keep the phone",
        "Cancel the phone number"
      ],
      "why": "A selective wipe removes work data and leaves personal photos and apps alone."
    },
    {
      "q": "Which is the main security concern with BYOD?",
      "answer": "The company has less control over the devices",
      "wrong": [
        "The devices cannot use Wi-Fi",
        "The devices cannot be encrypted",
        "The devices never get updates"
      ],
      "why": "Personal devices vary in patching, apps, and settings."
    }
  ]
},
{
  "acronym": "CAS",
  "name": "Column Address Strobe",
  "description": "The signal that tells memory which column of data to read. \"CAS latency\" (CL) is the delay before RAM delivers that data, so a lower number is faster at the same speed.",
  "questions": [
    {
      "q": "Two DDR5-6000 kits differ only in rating: CL30 and CL40. Which responds faster?",
      "answer": "CL30",
      "wrong": [
        "CL40",
        "They are identical",
        "It depends on the case"
      ],
      "why": "At the same data rate, lower CAS latency means less delay."
    },
    {
      "q": "What does a RAM module's CL number measure?",
      "answer": "Clock cycles before data is available",
      "wrong": [
        "Capacity in gigabytes",
        "Operating voltage",
        "Number of channels"
      ],
      "why": "CAS latency is counted in memory clock cycles."
    },
    {
      "q": "Modules with different CAS latencies are installed together. How will the system most likely run them?",
      "answer": "At the slower module's timings",
      "wrong": [
        "At the faster module's timings",
        "Each at its own timing",
        "Only one module will ever work"
      ],
      "why": "The memory controller usually settles on settings that every module supports."
    }
  ]
},
{
  "acronym": "CAC",
  "name": "Common Access Card",
  "description": "A smart ID card used by the US Department of Defense. It has a chip holding digital certificates, and it opens doors, signs in to computers, and signs documents.",
  "note": "CompTIA's list prints \"Calling-card Authorization Computer\". In practice, CAC means Common Access Card, the US military smart card.",
  "questions": [
    {
      "q": "A user inserts a CAC and then types a PIN to sign in. Which two authentication factors are used?",
      "answer": "Something you have and something you know",
      "wrong": [
        "Something you are and something you know",
        "Two things you know",
        "Somewhere you are and something you have"
      ],
      "why": "The card is something you have. The PIN is something you know."
    },
    {
      "q": "A Department of Defense user cannot sign in to a new laptop with a CAC. Which hardware is most likely missing?",
      "answer": "A smart card reader",
      "wrong": [
        "A fingerprint scanner",
        "A webcam",
        "A TV tuner"
      ],
      "why": "The card's chip must be read by a smart card reader, built in or USB."
    },
    {
      "q": "What is stored on a CAC's chip to prove the holder's identity?",
      "answer": "Digital certificates",
      "wrong": [
        "A Windows product key",
        "The user's email messages",
        "A copy of the BIOS"
      ],
      "why": "The card carries PKI certificates and their private keys."
    }
  ]
},
{
  "acronym": "CIFS",
  "name": "Common Internet File System",
  "description": "Microsoft's early version of the SMB file-sharing protocol. It let computers open files and printers over a network, but it is outdated and has been replaced by SMB 2 and 3.",
  "questions": [
    {
      "q": "CIFS is an old dialect of which protocol?",
      "answer": "SMB",
      "wrong": [
        "FTP",
        "HTTP",
        "LDAP"
      ],
      "why": "CIFS is essentially SMB version 1."
    },
    {
      "q": "A security scan finds a file server still using CIFS/SMBv1. What should be recommended?",
      "answer": "Disable it and use SMB 3",
      "wrong": [
        "Open port 445 to the internet",
        "Switch to Telnet",
        "Leave it for faster speeds"
      ],
      "why": "SMBv1 is insecure (WannaCry exploited it). SMB 3 adds encryption."
    },
    {
      "q": "Which TCP port do CIFS/SMB file shares use directly over TCP?",
      "answer": "445",
      "wrong": [
        "443",
        "389",
        "3389"
      ],
      "why": "SMB uses TCP 445. Older versions over NetBIOS used 137-139."
    }
  ]
},
{
  "acronym": "CMDB",
  "name": "Configuration Management Database",
  "description": "A central record of a company's IT items, such as servers, PCs, and software, and how they connect. It helps IT see what might break before making a change.",
  "questions": [
    {
      "q": "Before replacing a server, IT wants to know which applications depend on it. Where should they look?",
      "answer": "The CMDB",
      "wrong": [
        "The AUP",
        "The SDS",
        "The DHCP scope"
      ],
      "why": "A CMDB records configuration items and the relationships between them."
    },
    {
      "q": "What is each item tracked in a CMDB called?",
      "answer": "A configuration item",
      "wrong": [
        "A lease",
        "A partition",
        "A ticket"
      ],
      "why": "Anything tracked, from a router to a license, is a configuration item (CI)."
    },
    {
      "q": "What must happen after an approved server upgrade to keep the CMDB useful?",
      "answer": "The server's record must be updated",
      "wrong": [
        "The database must be erased",
        "The server must be renamed",
        "All user passwords must be reset"
      ],
      "why": "A CMDB helps only if it matches the real environment."
    }
  ]
},
{
  "acronym": "CMOS",
  "name": "Complementary Metal-Oxide Semiconductor",
  "description": "A small memory chip on the motherboard that holds BIOS settings such as the date and boot order. A coin battery keeps it powered when the PC is off.",
  "questions": [
    {
      "q": "A PC's date and time reset every time it is unplugged. What should be replaced?",
      "answer": "The CMOS battery",
      "wrong": [
        "The power supply",
        "The hard drive",
        "The CPU"
      ],
      "why": "A dead CMOS battery cannot keep the clock and settings alive."
    },
    {
      "q": "A PC won't boot after a failed overclock. How can the technician restore default firmware settings?",
      "answer": "Clear the CMOS",
      "wrong": [
        "Replace the RAM",
        "Format the SSD",
        "Reset the router"
      ],
      "why": "A jumper, button, or removing the battery briefly returns the firmware to its defaults."
    },
    {
      "q": "Which battery is most commonly used for the CMOS?",
      "answer": "CR2032 coin cell",
      "wrong": [
        "AA alkaline",
        "9 V",
        "18650 lithium-ion"
      ],
      "why": "Most motherboards use a 3 V CR2032 coin cell."
    }
  ]
},
{
  "acronym": "CNAME",
  "name": "Canonical Name",
  "description": "A DNS record that makes one name point to another name, like a nickname. For example, www.example.com can point to example.com.",
  "questions": [
    {
      "q": "An administrator wants shop.example.com to point to a hosting provider's host name. Which DNS record is needed?",
      "answer": "CNAME",
      "wrong": [
        "A",
        "MX",
        "TXT"
      ],
      "why": "A CNAME maps a name to another name. An A record maps a name to an IPv4 address."
    },
    {
      "q": "What does a CNAME record point to?",
      "answer": "Another domain name",
      "wrong": [
        "An IPv4 address",
        "A MAC address",
        "A mail priority"
      ],
      "why": "It is an alias, so its target is always a name."
    },
    {
      "q": "Several aliases use CNAMEs that point to server1.example.com. The server gets a new IP address. What must be updated?",
      "answer": "Only server1's A record",
      "wrong": [
        "Every CNAME record",
        "The MX record",
        "Every client's hosts file"
      ],
      "why": "The aliases follow the name, so changing the one A record fixes them all."
    }
  ]
},
{
  "acronym": "CPU",
  "name": "Central Processing Unit",
  "description": "The main chip that carries out a computer's instructions, often called its brain. Faster chips with more cores can do more work at once.",
  "questions": [
    {
      "q": "A PC shuts down after a few minutes of heavy use, and the CPU was recently replaced. What is the most likely cause?",
      "answer": "Missing or badly applied thermal paste",
      "wrong": [
        "A dead CMOS battery",
        "Too much RAM",
        "A faulty network cable"
      ],
      "why": "Without good contact to the heat sink, the CPU overheats and the PC shuts down to protect itself."
    },
    {
      "q": "A user runs several virtual machines at once. Which CPU feature helps most?",
      "answer": "More cores",
      "wrong": [
        "A brighter power LED",
        "Integrated audio",
        "A smaller socket"
      ],
      "why": "Each VM needs processing time, so more cores let more of them run smoothly."
    },
    {
      "q": "Which CPU feature lets one physical core handle two threads?",
      "answer": "Simultaneous multithreading",
      "wrong": [
        "Overclocking",
        "Dual-channel mode",
        "Throttling"
      ],
      "why": "Intel calls its version Hyper-Threading. AMD calls it SMT."
    }
  ]
},
{
  "acronym": "DB-9",
  "name": "Serial Communications D-Shell Connector, 9 pins",
  "description": "A D-shaped connector with 9 pins, used for older serial (RS-232) devices. You still see it on industrial machines and the console ports of some network equipment.",
  "questions": [
    {
      "q": "A technician's laptop has only USB ports but must connect to a device with a DB-9 console port. What is needed?",
      "answer": "A USB-to-serial adapter",
      "wrong": [
        "A DVI-to-VGA adapter",
        "A USB hub",
        "A PoE injector"
      ],
      "why": "The adapter gives the laptop an RS-232 serial port."
    },
    {
      "q": "Which standard is most associated with the DB-9 connector?",
      "answer": "RS-232",
      "wrong": [
        "802.11ac",
        "HDMI 2.1",
        "SATA III"
      ],
      "why": "RS-232 is the classic serial communication standard."
    },
    {
      "q": "Which connector is easily confused with DB-9 but has 15 pins and carries video?",
      "answer": "VGA",
      "wrong": [
        "BNC",
        "RJ45",
        "DisplayPort"
      ],
      "why": "VGA uses a similar-sized D-shell with 15 pins in three rows."
    }
  ]
},
{
  "acronym": "DDoS",
  "name": "Distributed Denial of Service",
  "description": "An attack in which many computers flood a website or network with traffic until real users can't get in. The attacking machines are often hacked devices called a botnet.",
  "questions": [
    {
      "q": "A web server is overwhelmed by requests from thousands of IP addresses worldwide. What is happening?",
      "answer": "DDoS",
      "wrong": [
        "On-path attack",
        "Phishing",
        "SQL injection"
      ],
      "why": "Many sources overwhelming one target is a distributed denial of service."
    },
    {
      "q": "What do attackers commonly use to launch a DDoS attack?",
      "answer": "A botnet",
      "wrong": [
        "A single USB drive",
        "A keylogger",
        "A rogue DNS TXT record"
      ],
      "why": "A botnet is a group of infected devices controlled together."
    },
    {
      "q": "Why is blocking a single IP address usually no help against a DDoS attack?",
      "answer": "The traffic comes from many sources",
      "wrong": [
        "IP addresses cannot be blocked",
        "DDoS traffic uses no IP addresses",
        "Firewalls allow only web traffic"
      ],
      "why": "Large attacks are normally handled by a provider or a DDoS mitigation service."
    }
  ]
},
{
  "acronym": "DDR",
  "name": "Double Data Rate",
  "description": "The type of memory used in modern computers. It moves data twice per clock tick, and each generation (DDR3, DDR4, DDR5) is faster but doesn't fit older slots.",
  "questions": [
    {
      "q": "A user buys DDR5 modules for a motherboard that supports DDR4. What will happen?",
      "answer": "They will not fit",
      "wrong": [
        "They will run at DDR4 speed",
        "They will work after a BIOS update",
        "They will run in single channel"
      ],
      "why": "The notch is in a different place and the voltage differs. Generations are not interchangeable."
    },
    {
      "q": "Which statement about DDR5 compared with DDR4 is correct?",
      "answer": "It runs at a lower voltage",
      "wrong": [
        "It has a slower data rate",
        "It uses fewer channels per module",
        "It works in DDR4 slots"
      ],
      "why": "DDR5 runs at 1.1 V and DDR4 at 1.2 V, and each DDR5 module has two subchannels."
    },
    {
      "q": "Why is the memory called \"double\" data rate?",
      "answer": "It transfers data twice per clock cycle",
      "wrong": [
        "It always comes in pairs",
        "It has twice the pins",
        "It stores two copies of data"
      ],
      "why": "Data moves on both the rising and the falling edge of the clock."
    }
  ]
},
{
  "acronym": "DHCP",
  "name": "Dynamic Host Configuration Protocol",
  "description": "A service that automatically gives devices an IP address and other network settings. It saves you from setting up every phone and computer by hand.",
  "questions": [
    {
      "q": "Which ports does DHCP use?",
      "answer": "UDP 67 and 68",
      "wrong": [
        "TCP 20 and 21",
        "UDP 161 and 162",
        "TCP 80 and 443"
      ],
      "why": "The server listens on UDP 67 and the client on UDP 68."
    },
    {
      "q": "A network printer must always get the same address, but the address should be managed centrally. What should be configured?",
      "answer": "A DHCP reservation",
      "wrong": [
        "A shorter lease",
        "APIPA",
        "A CNAME record"
      ],
      "why": "A reservation ties an IP address to the printer's MAC address."
    },
    {
      "q": "New devices can't get an address, but devices already connected work fine. What is the most likely cause?",
      "answer": "The DHCP scope is exhausted",
      "wrong": [
        "The DNS server is down",
        "The gateway has failed",
        "The switch has no VLANs"
      ],
      "why": "With no free addresses in the scope, new clients get nothing."
    }
  ]
},
{
  "acronym": "DIMM",
  "name": "Dual In-line Memory Module",
  "description": "The long memory stick used in desktop computers. It clips into a slot on the motherboard.",
  "questions": [
    {
      "q": "A technician is adding memory to a standard desktop. Which module type is needed?",
      "answer": "DIMM",
      "wrong": [
        "SODIMM",
        "mSATA",
        "M.2"
      ],
      "why": "Desktops use full-size DIMMs. Most laptops use SODIMMs."
    },
    {
      "q": "How many pins do DDR4 and DDR5 desktop DIMMs have?",
      "answer": "288",
      "wrong": [
        "240",
        "260",
        "184"
      ],
      "why": "Both have 288 pins, but the notch is in a different place. DDR3 DIMMs have 240."
    },
    {
      "q": "Two matching DIMMs are installed, but the system runs in single-channel mode. What should be done?",
      "answer": "Move them to the correct pair of slots",
      "wrong": [
        "Replace the PSU",
        "Add a third DIMM",
        "Update the graphics driver"
      ],
      "why": "Dual channel needs modules in paired slots, often marked by matching color."
    }
  ]
},
{
  "acronym": "DKIM",
  "name": "DomainKeys Identified Mail",
  "description": "An email check that adds a digital signature to outgoing messages. The receiver uses it to confirm that the message really came from that domain and wasn't changed.",
  "questions": [
    {
      "q": "Which statement best describes DKIM?",
      "answer": "It digitally signs outgoing email",
      "wrong": [
        "It lists servers allowed to send mail",
        "It encrypts the whole message",
        "It blocks large attachments"
      ],
      "why": "DKIM signs messages. SPF is the list of allowed servers."
    },
    {
      "q": "Where does a receiving mail server find a domain's DKIM public key?",
      "answer": "In a DNS TXT record",
      "wrong": [
        "In the email body",
        "In the DHCP scope",
        "In the user's address book"
      ],
      "why": "The public key is published in DNS as a TXT record."
    },
    {
      "q": "Which mechanism tells receivers what to do when DKIM and SPF checks fail?",
      "answer": "DMARC",
      "wrong": [
        "IMAP",
        "SNMP",
        "LDAP"
      ],
      "why": "DMARC builds on SPF and DKIM and sets the policy: none, quarantine, or reject."
    }
  ]
},
{
  "acronym": "DLP",
  "name": "Data Loss Prevention",
  "description": "Security tools that stop private data from leaving the company. They can block an email, upload, or USB copy that contains things like credit card numbers.",
  "questions": [
    {
      "q": "An employee's email is blocked because it contains customers' Social Security numbers. Which system did this?",
      "answer": "DLP",
      "wrong": [
        "UPS",
        "DHCP",
        "QoS"
      ],
      "why": "DLP scans content for sensitive data and stops it from leaving."
    },
    {
      "q": "A company wants to stop staff from copying confidential files to USB drives. What should be deployed?",
      "answer": "Endpoint DLP",
      "wrong": [
        "A load balancer",
        "A spam gateway",
        "RAID 1"
      ],
      "why": "Endpoint DLP controls what users can copy off their own machines."
    },
    {
      "q": "Which type of data is a DLP rule most likely written to detect?",
      "answer": "Credit card numbers",
      "wrong": [
        "Screen resolutions",
        "IP lease times",
        "Font files"
      ],
      "why": "DLP targets regulated data such as payment, health, and personal information."
    }
  ]
},
{
  "acronym": "DMARC",
  "name": "Domain-based Message Authentication, Reporting, and Conformance",
  "description": "A rule that a domain owner publishes to tell mail servers what to do with fake emails using its name. It relies on SPF and DKIM checks and sends reports back.",
  "questions": [
    {
      "q": "A company wants email that fails SPF and DKIM checks to be rejected by receivers. What should it publish?",
      "answer": "A DMARC policy",
      "wrong": [
        "An MX record",
        "A CNAME record",
        "A DHCP option"
      ],
      "why": "DMARC's p=reject policy asks receivers to refuse failing mail."
    },
    {
      "q": "Which record type holds a DMARC policy?",
      "answer": "TXT",
      "wrong": [
        "A",
        "MX",
        "AAAA"
      ],
      "why": "DMARC is published as a TXT record at _dmarc.yourdomain."
    },
    {
      "q": "Which are the three valid DMARC policies?",
      "answer": "None, quarantine, reject",
      "wrong": [
        "Allow, block, encrypt",
        "Low, medium, high",
        "Accept, forward, delete"
      ],
      "why": "None only monitors, quarantine sends to spam, and reject refuses the message."
    }
  ]
},
{
  "acronym": "DNS",
  "name": "Domain Name System",
  "description": "The internet's phone book. It turns names like example.com into the IP addresses that computers use to find each other.",
  "questions": [
    {
      "q": "A user can ping 8.8.8.8 but can't open websites by name. What is the most likely problem?",
      "answer": "DNS",
      "wrong": [
        "DHCP",
        "The default gateway",
        "The network cable"
      ],
      "why": "IP connectivity works, so name resolution is the likely fault."
    },
    {
      "q": "Which port does DNS use?",
      "answer": "53",
      "wrong": [
        "25",
        "110",
        "143"
      ],
      "why": "DNS uses port 53, normally UDP, and TCP for large responses and zone transfers."
    },
    {
      "q": "Which DNS record maps a host name to an IPv6 address?",
      "answer": "AAAA",
      "wrong": [
        "A",
        "MX",
        "CNAME"
      ],
      "why": "A is for IPv4 and AAAA is for IPv6."
    }
  ]
},
{
  "acronym": "DoS",
  "name": "Denial of Service",
  "description": "An attack that overloads or crashes a system so real users can't use it. It comes from a single source, while a DDoS comes from many.",
  "questions": [
    {
      "q": "One computer floods a server with traffic until it stops responding. Which attack is this?",
      "answer": "DoS",
      "wrong": [
        "DDoS",
        "Spoofing",
        "Phishing"
      ],
      "why": "A single source makes it a DoS rather than a DDoS."
    },
    {
      "q": "Which security goal does a DoS attack mainly harm?",
      "answer": "Availability",
      "wrong": [
        "Confidentiality",
        "Integrity",
        "Non-repudiation"
      ],
      "why": "The data isn't stolen or changed. It just can't be reached."
    },
    {
      "q": "A DoS attack comes from one known IP address. What is the quickest way to reduce it?",
      "answer": "Block that address at the firewall",
      "wrong": [
        "Reinstall the server",
        "Change the SSID",
        "Add a DNS record"
      ],
      "why": "With only one source, a single firewall rule can stop it."
    }
  ]
},
{
  "acronym": "DRM",
  "name": "Digital Rights Management",
  "description": "Technology that limits how you can copy, share, or play digital content such as movies, music, and e-books. It protects the owner's copyright.",
  "questions": [
    {
      "q": "A purchased e-book opens on the buyer's tablet but not when copied to a friend's. What is preventing it?",
      "answer": "DRM",
      "wrong": [
        "QoS",
        "TPM",
        "NAT"
      ],
      "why": "DRM ties content to an authorized account or device."
    },
    {
      "q": "What is the main purpose of DRM?",
      "answer": "Control the use of copyrighted content",
      "wrong": [
        "Speed up downloads",
        "Compress video files",
        "Remove malware"
      ],
      "why": "DRM enforces the license terms set by the copyright holder."
    },
    {
      "q": "A streaming app shows a black screen on an older projector, but its menus appear normally. What is the most likely cause?",
      "answer": "The projector does not support HDCP",
      "wrong": [
        "The projector lamp is dead",
        "The HDMI cable is in backward",
        "The laptop has no IP address"
      ],
      "why": "HDCP is copy protection used over HDMI. Protected video won't play on displays that lack it."
    }
  ]
},
{
  "acronym": "DSL",
  "name": "Digital Subscriber Line",
  "description": "Internet service that runs over ordinary telephone wires. It is slower than cable or fiber, and it gets slower the farther you are from the provider's office.",
  "questions": [
    {
      "q": "A home DSL user hears static on phone calls whenever the internet is on. What should be installed?",
      "answer": "A DSL filter on the phone line",
      "wrong": [
        "A new Wi-Fi antenna",
        "A coax splitter",
        "A PoE injector"
      ],
      "why": "Filters keep the high-frequency data signal away from the phones."
    },
    {
      "q": "Which connector plugs a DSL modem into the wall?",
      "answer": "RJ11",
      "wrong": [
        "F-type",
        "LC",
        "BNC"
      ],
      "why": "DSL uses telephone lines, which use RJ11."
    },
    {
      "q": "Which factor most affects DSL speed?",
      "answer": "Distance from the provider's central office",
      "wrong": [
        "The number of neighbors online",
        "Cloud cover",
        "The PC's screen size"
      ],
      "why": "The signal weakens with distance. Shared neighborhood bandwidth is a cable internet issue."
    }
  ]
},
{
  "acronym": "DVI",
  "name": "Digital Visual Interface",
  "description": "A video connector, usually white, for linking a computer to a monitor. It carries video only, and some versions also support older analog screens.",
  "questions": [
    {
      "q": "Which DVI type carries both digital and analog signals?",
      "answer": "DVI-I",
      "wrong": [
        "DVI-D",
        "DVI-A",
        "HDMI"
      ],
      "why": "I is for integrated. DVI-D is digital only and DVI-A is analog only."
    },
    {
      "q": "A user connects a PC to a TV with a DVI-to-HDMI cable. The picture is fine, but there is no sound. Why?",
      "answer": "DVI is a video-only interface",
      "wrong": [
        "The TV is not HDCP compliant",
        "The cable is longer than 1 m",
        "The refresh rate is too high"
      ],
      "why": "DVI doesn't officially carry audio, so sound needs a separate cable."
    },
    {
      "q": "What does dual-link DVI provide over single-link?",
      "answer": "Higher resolution support",
      "wrong": [
        "Longer battery life",
        "Network access",
        "Power delivery"
      ],
      "why": "Dual-link adds data pairs, allowing up to 2560x1600 at 60 Hz."
    }
  ]
},
{
  "acronym": "ECC",
  "name": "Error-correcting Code",
  "description": "Memory that can find and fix small data errors by itself. It is used in servers and workstations, where crashes or wrong data would be costly.",
  "questions": [
    {
      "q": "Which system would benefit most from ECC memory?",
      "answer": "A database server",
      "wrong": [
        "A home gaming PC",
        "A digital picture frame",
        "A budget Chromebook"
      ],
      "why": "Servers need reliability and run around the clock."
    },
    {
      "q": "What can standard ECC RAM do?",
      "answer": "Correct single-bit errors",
      "wrong": [
        "Double the memory speed",
        "Recover deleted files",
        "Encrypt stored data"
      ],
      "why": "ECC corrects single-bit errors and detects double-bit errors."
    },
    {
      "q": "ECC modules are installed in a desktop that doesn't boot with them. What is the most likely reason?",
      "answer": "The motherboard or CPU does not support them",
      "wrong": [
        "ECC RAM needs its own power cable",
        "ECC works only in laptops",
        "The SSD is too small"
      ],
      "why": "ECC needs support from both the motherboard and the CPU's memory controller."
    }
  ]
},
{
  "acronym": "EDR",
  "name": "Endpoint Detection and Response",
  "description": "Security software that watches computers for suspicious behavior, not just known viruses. It alerts the security team and can isolate an infected machine.",
  "questions": [
    {
      "q": "How does EDR differ from traditional antivirus?",
      "answer": "It monitors behavior and helps respond",
      "wrong": [
        "It only scans files by signature",
        "It works only on routers",
        "It replaces the operating system"
      ],
      "why": "EDR records activity, detects unusual behavior, and supports investigation and containment."
    },
    {
      "q": "EDR detects ransomware on a laptop. Which automatic action best limits the spread?",
      "answer": "Isolate the laptop from the network",
      "wrong": [
        "Defragment the drive",
        "Email all users",
        "Raise the screen brightness"
      ],
      "why": "Network isolation contains the threat while keeping the machine available for investigation."
    },
    {
      "q": "Where is EDR software installed?",
      "answer": "On devices such as laptops and servers",
      "wrong": [
        "Only on the internet router",
        "On the patch panel",
        "On the ISP's equipment"
      ],
      "why": "Endpoints are the user devices and servers on the network."
    }
  ]
},
{
  "acronym": "EFS",
  "name": "Encrypting File System",
  "description": "A Windows feature that encrypts chosen files and folders on an NTFS drive. Only the user who encrypted them can normally open them.",
  "questions": [
    {
      "q": "A user wants to encrypt one folder on a shared PC, not the whole drive. Which Windows feature fits?",
      "answer": "EFS",
      "wrong": [
        "BitLocker",
        "TPM",
        "Secure Boot"
      ],
      "why": "EFS works on files and folders. BitLocker encrypts whole volumes."
    },
    {
      "q": "Which file system does EFS require?",
      "answer": "NTFS",
      "wrong": [
        "FAT32",
        "exFAT",
        "APFS"
      ],
      "why": "EFS is a feature of NTFS."
    },
    {
      "q": "An administrator resets a local user's password, and the user can no longer open EFS files. Why?",
      "answer": "The encryption key is tied to the user's credentials",
      "wrong": [
        "EFS files expire after 30 days",
        "The files were moved to FAT32",
        "The PC lost its IP address"
      ],
      "why": "A forced reset breaks access to the key. This is why keys should be backed up."
    }
  ]
},
{
  "acronym": "EOL",
  "name": "End-of-life",
  "description": "The point when a maker stops selling or supporting a product. After support ends there are no security fixes, so the product becomes risky to use.",
  "questions": [
    {
      "q": "What is the main risk of running an EOL operating system?",
      "answer": "It no longer gets security updates",
      "wrong": [
        "It uses less power",
        "It cannot be turned off",
        "It deletes old files"
      ],
      "why": "New vulnerabilities stay open for good."
    },
    {
      "q": "A machine controlled by an EOL operating system can't be replaced this year. What is the best way to reduce the risk?",
      "answer": "Isolate it from the rest of the network",
      "wrong": [
        "Connect it directly to the internet",
        "Disable its firewall",
        "Give everyone admin rights"
      ],
      "why": "Segmentation limits who can reach the vulnerable system."
    },
    {
      "q": "A company learns that its firewall model reaches EOL next year. What should it do?",
      "answer": "Plan and budget for a replacement",
      "wrong": [
        "Turn off logging",
        "Remove its password",
        "Wait until it fails"
      ],
      "why": "Replacing equipment before support ends avoids a period without patches."
    }
  ]
},
{
  "acronym": "eSATA",
  "name": "External Serial Advanced Technology Attachment",
  "description": "A port for connecting external hard drives at the same speed as internal ones. USB 3 has mostly replaced it.",
  "questions": [
    {
      "q": "An external drive is connected by eSATA but doesn't power on. What is the most likely reason?",
      "answer": "eSATA does not supply power",
      "wrong": [
        "The cable is too short",
        "The drive is formatted as NTFS",
        "eSATA needs an IP address"
      ],
      "why": "Standard eSATA carries data only, so the drive needs its own power supply."
    },
    {
      "q": "What is the maximum data rate of eSATA based on SATA III?",
      "answer": "6 Gbps",
      "wrong": [
        "480 Mbps",
        "40 Gbps",
        "100 Mbps"
      ],
      "why": "It matches internal SATA III at 6 Gbps."
    },
    {
      "q": "Which connection has largely replaced eSATA for external drives?",
      "answer": "USB 3.x",
      "wrong": [
        "VGA",
        "RJ11",
        "PS/2"
      ],
      "why": "USB 3.x is as fast or faster, supplies power, and is on every PC."
    }
  ]
},
{
  "acronym": "ESD",
  "name": "Electrostatic Discharge",
  "description": "The small spark of static electricity that jumps between objects. Even one you can't feel can ruin computer parts, so technicians ground themselves first.",
  "questions": [
    {
      "q": "What should a technician wear while installing a motherboard?",
      "answer": "An ESD wrist strap",
      "wrong": [
        "Wool gloves",
        "Rubber-soled shoes only",
        "A metal ring"
      ],
      "why": "A grounded wrist strap safely drains static from the body."
    },
    {
      "q": "How should a graphics card be stored while it is out of the PC?",
      "answer": "In an antistatic bag",
      "wrong": [
        "In a plastic grocery bag",
        "On carpet",
        "In aluminum foil with a battery"
      ],
      "why": "Antistatic bags shield parts from static charge."
    },
    {
      "q": "Which condition increases the risk of ESD?",
      "answer": "Low humidity",
      "wrong": [
        "High humidity",
        "Dim lighting",
        "Loud noise"
      ],
      "why": "Dry air lets static build up. About 40-60% humidity is recommended."
    }
  ]
},
{
  "acronym": "eSIM",
  "name": "Embedded SIM",
  "description": "A SIM built into the phone that can't be taken out. You add a phone plan by downloading it, often by scanning a QR code, instead of inserting a card.",
  "questions": [
    {
      "q": "A traveler wants a local data plan without swapping cards. Which phone feature allows this?",
      "answer": "eSIM",
      "wrong": [
        "NFC",
        "GPS",
        "Bluetooth"
      ],
      "why": "eSIM plans are downloaded, so the main SIM can stay active."
    },
    {
      "q": "How is an eSIM plan typically added to a phone?",
      "answer": "By scanning a carrier's QR code",
      "wrong": [
        "By replacing the battery",
        "By pairing over Bluetooth audio",
        "By formatting the storage"
      ],
      "why": "The QR code or a carrier app downloads the plan to the phone."
    },
    {
      "q": "A user with an eSIM gets a new phone. How is service moved?",
      "answer": "Transfer or reissue the eSIM profile",
      "wrong": [
        "Move the plastic card",
        "Solder the chip across",
        "Copy the photos"
      ],
      "why": "There is no physical card, so the carrier or phone transfers the profile."
    }
  ]
},
{
  "acronym": "EULA",
  "name": "End-user License Agreement",
  "description": "The legal agreement you accept before using software. It says what you can and can't do, such as how many computers you may install it on.",
  "questions": [
    {
      "q": "A user installs one single-PC license on five computers. What has the user violated?",
      "answer": "The EULA",
      "wrong": [
        "The SLA",
        "The MNDA",
        "The SDS"
      ],
      "why": "The EULA sets how many installations the license allows."
    },
    {
      "q": "When does a user normally accept a EULA?",
      "answer": "During software installation",
      "wrong": [
        "When a hard drive fails",
        "When resetting a router",
        "After uninstalling"
      ],
      "why": "Clicking \"I accept\" during setup agrees to the terms."
    },
    {
      "q": "A small business wants to use an app licensed for \"personal use only\". What should a technician advise?",
      "answer": "Buy a commercial license",
      "wrong": [
        "Install it anyway",
        "Remove the EULA file",
        "Use a cracked copy"
      ],
      "why": "Personal licenses don't cover business use."
    }
  ]
},
{
  "acronym": "exFAT",
  "name": "Extended File Allocation Table",
  "description": "A simple file system for USB drives and memory cards. It works with both Windows and Mac and has no 4 GB file limit like FAT32.",
  "questions": [
    {
      "q": "A user must move a 10 GB video between a Mac and a Windows PC on a USB drive. Which file system is best?",
      "answer": "exFAT",
      "wrong": [
        "FAT32",
        "APFS",
        "ext4"
      ],
      "why": "Both systems can read and write exFAT, and it handles files over 4 GB."
    },
    {
      "q": "What is the main advantage of exFAT over FAT32?",
      "answer": "It supports files larger than 4 GB",
      "wrong": [
        "It supports file permissions",
        "It encrypts files",
        "It keeps a journal"
      ],
      "why": "exFAT is still simple. It has no permissions, encryption, or journaling."
    },
    {
      "q": "Which is a reason not to use exFAT for a Windows system drive?",
      "answer": "It lacks permissions and journaling",
      "wrong": [
        "It is limited to 32 GB",
        "It works only on Macs",
        "It cannot store photos"
      ],
      "why": "Windows must be installed on NTFS, which provides both."
    }
  ]
},
{
  "acronym": "FaaS",
  "name": "Function As A Service",
  "description": "A cloud service that runs small pieces of code only when needed. You don't manage any servers, and you pay only while the code runs.",
  "questions": [
    {
      "q": "A developer wants code to run only when a file is uploaded, without managing servers. Which cloud model fits?",
      "answer": "FaaS",
      "wrong": [
        "IaaS",
        "On-premises",
        "DaaS"
      ],
      "why": "FaaS, or serverless, runs functions in response to events."
    },
    {
      "q": "Which is an example of FaaS?",
      "answer": "AWS Lambda",
      "wrong": [
        "Microsoft 365",
        "A rented virtual server",
        "Google Drive"
      ],
      "why": "AWS Lambda and Azure Functions are FaaS. Microsoft 365 is SaaS."
    },
    {
      "q": "How is FaaS usually billed?",
      "answer": "By executions and run time",
      "wrong": [
        "By a one-time license",
        "By the number of printers",
        "By a flat yearly server lease"
      ],
      "why": "If the code doesn't run, there is normally little or no charge."
    }
  ]
},
{
  "acronym": "FAT32",
  "name": "32-bit File Allocation Table",
  "description": "An older file system that almost every device can read. It can't store any single file larger than 4 GB.",
  "questions": [
    {
      "q": "A user can't copy a 6 GB file to a USB drive with 20 GB free. Why?",
      "answer": "The drive is formatted as FAT32",
      "wrong": [
        "The drive is write protected",
        "The USB port is too slow",
        "The file is encrypted"
      ],
      "why": "FAT32 limits each file to 4 GB, no matter how much space is free."
    },
    {
      "q": "Why is FAT32 still used on some USB drives?",
      "answer": "Nearly every device can read it",
      "wrong": [
        "It is the most secure",
        "It supports the largest files",
        "It has built-in backups"
      ],
      "why": "Its wide compatibility suits firmware updates, cameras, and older devices."
    },
    {
      "q": "Which command converts a FAT32 volume to NTFS without erasing files?",
      "answer": "convert D: /fs:ntfs",
      "wrong": [
        "format D: /fs:ntfs",
        "chkdsk D: /f",
        "diskpart clean"
      ],
      "why": "convert keeps the data. format and clean erase it."
    }
  ]
},
{
  "acronym": "FRT",
  "name": "Facial Recognition Technology",
  "description": "Technology that identifies a person by their face. Phones and laptops use it to unlock, and some buildings use it for entry.",
  "questions": [
    {
      "q": "Which authentication factor is facial recognition?",
      "answer": "Something you are",
      "wrong": [
        "Something you know",
        "Something you have",
        "Somewhere you are"
      ],
      "why": "Biometrics such as face and fingerprint are something you are."
    },
    {
      "q": "A laptop's face sign-in works in the office but fails in the dark, while newer models work. What do the newer models have?",
      "answer": "An infrared camera",
      "wrong": [
        "A larger battery",
        "A faster SSD",
        "A brighter keyboard"
      ],
      "why": "IR cameras see the face without visible light and are harder to fool with a photo."
    },
    {
      "q": "A user's phone doesn't recognize their face after a major change in appearance. What should be done?",
      "answer": "Enroll the face again",
      "wrong": [
        "Replace the screen",
        "Reset the router",
        "Format the SD card"
      ],
      "why": "Sign in with the PIN and register the new appearance."
    }
  ]
},
{
  "acronym": "FTP",
  "name": "File Transfer Protocol",
  "description": "An old way to move files between computers over a network. It doesn't encrypt anything, not even your password, so secure versions like SFTP are preferred.",
  "questions": [
    {
      "q": "Which ports does FTP use?",
      "answer": "TCP 20 and 21",
      "wrong": [
        "TCP 22 and 23",
        "UDP 67 and 68",
        "TCP 137 and 139"
      ],
      "why": "Port 21 carries commands, and port 20 carries data in active mode."
    },
    {
      "q": "Why should FTP not be used to send confidential files over the internet?",
      "answer": "It sends data and passwords in clear text",
      "wrong": [
        "It can't send files over 1 MB",
        "It works only on local networks",
        "It deletes the original file"
      ],
      "why": "Anyone capturing the traffic can read it."
    },
    {
      "q": "Which is a secure replacement for FTP that uses port 22?",
      "answer": "SFTP",
      "wrong": [
        "TFTP",
        "Telnet",
        "SMTP"
      ],
      "why": "SFTP runs over SSH on port 22."
    }
  ]
},
{
  "acronym": "GFS",
  "name": "Grandfather-Father-Son",
  "description": "A backup schedule that keeps daily (son), weekly (father), and monthly (grandfather) copies. It lets you go back to recent or older versions without keeping everything.",
  "questions": [
    {
      "q": "In a typical GFS plan, which backup is the \"grandfather\"?",
      "answer": "The monthly full backup",
      "wrong": [
        "The daily backup",
        "The weekly backup",
        "The hourly snapshot"
      ],
      "why": "Son is daily, father is weekly, and grandfather is monthly."
    },
    {
      "q": "What is the main benefit of GFS rotation?",
      "answer": "Several restore points with limited media",
      "wrong": [
        "No need to test backups",
        "Faster internet speed",
        "Automatic virus removal"
      ],
      "why": "It balances how far back you can restore against storage cost."
    },
    {
      "q": "A company using GFS stores its monthly tapes at another site. What does this protect against?",
      "answer": "A fire at the main office",
      "wrong": [
        "A weak Wi-Fi signal",
        "An expired license",
        "A forgotten PIN"
      ],
      "why": "Off-site copies survive a disaster at the main location."
    }
  ]
},
{
  "acronym": "GPS",
  "name": "Global Positioning System",
  "description": "A network of satellites that lets a device work out where it is. Phones use it for maps, finding a lost device, and location-based apps.",
  "questions": [
    {
      "q": "A phone's map shows the wrong location indoors but works outside. What is the most likely reason?",
      "answer": "Satellite signals are blocked indoors",
      "wrong": [
        "The SIM card is full",
        "Bluetooth is turned on",
        "The screen is dirty"
      ],
      "why": "GPS needs a clear view of the sky."
    },
    {
      "q": "A user's phone battery drains quickly because apps constantly check location. What should be done?",
      "answer": "Limit apps' location permissions",
      "wrong": [
        "Replace the SIM",
        "Turn on NFC",
        "Raise screen brightness"
      ],
      "why": "Allowing location only while an app is in use saves power and protects privacy."
    },
    {
      "q": "Which policy feature uses GPS to turn off phone cameras inside a secure building?",
      "answer": "Geofencing",
      "wrong": [
        "Overclocking",
        "Tethering",
        "Mirroring"
      ],
      "why": "A geofence triggers actions when a device enters or leaves an area."
    }
  ]
},
{
  "acronym": "GPT",
  "name": "GUID [Globally Unique Identifier] Partition Table",
  "description": "The modern way of dividing a drive into partitions. It supports drives over 2 TB and is used with UEFI, replacing the older MBR style.",
  "questions": [
    {
      "q": "A new 4 TB drive shows only 2 TB of usable space. What should be done?",
      "answer": "Convert it from MBR to GPT",
      "wrong": [
        "Replace the SATA cable",
        "Format it as FAT32",
        "Update the graphics driver"
      ],
      "why": "MBR can address only about 2 TB. GPT removes that limit."
    },
    {
      "q": "How many primary partitions does Windows support on a GPT disk?",
      "answer": "128",
      "wrong": [
        "4",
        "2",
        "16"
      ],
      "why": "MBR allows only four primary partitions."
    },
    {
      "q": "Which firmware mode does Windows need in order to boot from a GPT disk?",
      "answer": "UEFI",
      "wrong": [
        "Legacy BIOS",
        "CSM only",
        "PXE"
      ],
      "why": "Windows boots from GPT disks only in UEFI mode."
    }
  ]
},
{
  "acronym": "GPU",
  "name": "Graphics Processing Unit",
  "description": "The chip that draws images and video on your screen. It can be built into the CPU or be a separate card, and it is also used for gaming, video editing, and AI.",
  "questions": [
    {
      "q": "After a graphics card is installed, there is no picture. The monitor is still plugged into the motherboard's video port. What should be done?",
      "answer": "Move the cable to the graphics card",
      "wrong": [
        "Replace the RAM",
        "Reinstall Windows",
        "Change the boot order"
      ],
      "why": "Many systems disable onboard video when a card is installed."
    },
    {
      "q": "A new high-end GPU causes the PC to shut down during games. What is the most likely cause?",
      "answer": "The PSU wattage is too low",
      "wrong": [
        "The CMOS battery is weak",
        "The monitor is too large",
        "The DNS server is slow"
      ],
      "why": "Powerful GPUs draw a lot of power under load."
    },
    {
      "q": "Which slot should be used for a modern graphics card?",
      "answer": "PCIe x16",
      "wrong": [
        "PCIe x1",
        "M.2",
        "PCI"
      ],
      "why": "The x16 slot provides the most bandwidth."
    }
  ]
},
{
  "acronym": "GUI",
  "name": "Graphical User Interface",
  "description": "A way to use a computer with windows, icons, and a pointer instead of typing commands. Windows, macOS, and phones all use one.",
  "questions": [
    {
      "q": "What is the opposite of a GUI?",
      "answer": "A command-line interface",
      "wrong": [
        "A touchscreen",
        "A file system",
        "A web browser"
      ],
      "why": "A CLI uses typed text commands."
    },
    {
      "q": "Why might a server be installed without a GUI?",
      "answer": "To use fewer resources and reduce attack surface",
      "wrong": [
        "To make it easier for beginners",
        "To support more monitors",
        "To avoid needing updates"
      ],
      "why": "Less software running means less to patch and more resources for the server's work."
    },
    {
      "q": "A technician must change a setting on 200 PCs. Why is a script better than the GUI?",
      "answer": "It repeats the task quickly and consistently",
      "wrong": [
        "It is easier to look at",
        "It needs no permissions",
        "It works without a computer"
      ],
      "why": "GUIs are easy for single tasks. Scripts suit repeated ones."
    }
  ]
},
{
  "acronym": "GUID",
  "name": "Globally Unique Identifier",
  "description": "A very long ID number that is practically certain never to repeat. Windows uses GUIDs to label things like disks, partitions, and software.",
  "questions": [
    {
      "q": "How long is a GUID?",
      "answer": "128 bits",
      "wrong": [
        "32 bits",
        "48 bits",
        "64 bits"
      ],
      "why": "A GUID is 128 bits. A MAC address is 48 bits, and an IPv4 address is 32."
    },
    {
      "q": "Which looks like a GUID?",
      "answer": "3f2504e0-4f89-41d3-9a0c-0305e82c3301",
      "wrong": [
        "00:1A:2B:3C:4D:5E",
        "192.168.1.10",
        "fe80::1"
      ],
      "why": "GUIDs are 32 hexadecimal digits in groups of 8-4-4-4-12."
    },
    {
      "q": "Which partitioning style is named after GUIDs?",
      "answer": "GPT",
      "wrong": [
        "MBR",
        "LVM",
        "RAID"
      ],
      "why": "GPT stands for GUID Partition Table and gives every partition a GUID."
    }
  ]
},
{
  "acronym": "HD",
  "name": "High Definition",
  "description": "A sharper picture than old standard TV. Usually it means 1280x720 (720p), while 1920x1080 is called Full HD.",
  "questions": [
    {
      "q": "Which resolution is known as Full HD?",
      "answer": "1920x1080",
      "wrong": [
        "1280x720",
        "2560x1440",
        "3840x2160"
      ],
      "why": "1280x720 is HD, 2560x1440 is QHD, and 3840x2160 is 4K UHD."
    },
    {
      "q": "A 1080p monitor looks blurry after a driver update. What should be checked first?",
      "answer": "The display is set to native resolution",
      "wrong": [
        "The Wi-Fi channel",
        "The boot order",
        "The RAM speed"
      ],
      "why": "LCD screens look sharp only at their native resolution."
    },
    {
      "q": "Which cable can carry both high-definition video and audio to a TV?",
      "answer": "HDMI",
      "wrong": [
        "VGA",
        "DVI-D",
        "RJ45 patch cable to a switch"
      ],
      "why": "HDMI carries both in one cable. VGA and DVI are video only."
    }
  ]
},
{
  "acronym": "HDD",
  "name": "Hard Disk Drive",
  "description": "A storage device that saves data on spinning magnetic disks. It is cheap and roomy but slower and easier to damage than an SSD.",
  "questions": [
    {
      "q": "A user hears clicking from a PC that has become very slow. What should be done first?",
      "answer": "Back up the data",
      "wrong": [
        "Defragment the drive",
        "Reinstall Windows",
        "Add RAM"
      ],
      "why": "Clicking often means the HDD is failing, so protect the data before anything else."
    },
    {
      "q": "Which HDD specification has the most direct effect on access speed?",
      "answer": "Rotational speed (RPM)",
      "wrong": [
        "Case color",
        "Drive weight",
        "Partition label"
      ],
      "why": "Faster spinning means less waiting for data to pass under the head."
    },
    {
      "q": "Which is an advantage of an HDD over an SSD?",
      "answer": "Lower cost per terabyte",
      "wrong": [
        "Silent operation",
        "Better shock resistance",
        "Faster boot times"
      ],
      "why": "HDDs remain a cheap choice for bulk storage and backups."
    }
  ]
},
{
  "acronym": "HDMI",
  "name": "High-definition Media Interface",
  "description": "A common cable for sending both video and sound to a TV or monitor. One cable does both jobs.",
  "questions": [
    {
      "q": "Which statement about HDMI is true?",
      "answer": "It carries audio and video",
      "wrong": [
        "It carries video only",
        "It is analog",
        "It needs thumbscrews"
      ],
      "why": "HDMI is digital and carries sound as well as picture."
    },
    {
      "q": "A laptop connected by HDMI shows a picture on the TV, but sound comes from the laptop. What should be changed?",
      "answer": "The default audio output device",
      "wrong": [
        "The HDMI cable type",
        "The screen resolution",
        "The refresh rate"
      ],
      "why": "Select the TV as the playback device in sound settings."
    },
    {
      "q": "A user wants 4K at 120 Hz on a new TV. Which HDMI version is needed?",
      "answer": "2.1",
      "wrong": [
        "1.4",
        "1.2",
        "2.0"
      ],
      "why": "HDMI 2.1 (48 Gbps) supports 4K at 120 Hz. HDMI 2.0 supports 4K at 60 Hz."
    }
  ]
},
{
  "acronym": "HSM",
  "name": "Hardware Security Module",
  "description": "A special device that creates and protects encryption keys. Banks and large companies use it so the keys never leave the secure hardware.",
  "questions": [
    {
      "q": "A bank needs a dedicated, tamper-resistant device to manage encryption keys for many servers. What should it use?",
      "answer": "HSM",
      "wrong": [
        "TPM",
        "NAS",
        "KVM"
      ],
      "why": "An HSM serves many systems. A TPM protects a single computer."
    },
    {
      "q": "How does an HSM differ from a TPM?",
      "answer": "It is typically a separate device or card",
      "wrong": [
        "It is always built into a CPU",
        "It stores only photos",
        "It works only with Wi-Fi"
      ],
      "why": "HSMs are removable or network-attached. TPMs are built into one machine."
    },
    {
      "q": "What should happen if someone physically tampers with an HSM?",
      "answer": "It should erase its keys",
      "wrong": [
        "It should print its keys",
        "It should email its keys",
        "It should speed up"
      ],
      "why": "Tamper response protects the keys by destroying them."
    }
  ]
},
{
  "acronym": "HTTP",
  "name": "Hypertext Transfer Protocol",
  "description": "The basic rules web browsers and websites use to exchange pages. It isn't encrypted, so others on the network could read what you send.",
  "questions": [
    {
      "q": "Which port does HTTP use by default?",
      "answer": "80",
      "wrong": [
        "443",
        "21",
        "3389"
      ],
      "why": "HTTP uses TCP 80. HTTPS uses 443."
    },
    {
      "q": "Why should a login page not use HTTP?",
      "answer": "Credentials travel in clear text",
      "wrong": [
        "HTTP cannot show forms",
        "HTTP blocks images",
        "HTTP needs a VPN"
      ],
      "why": "HTTP has no encryption, so passwords can be captured."
    },
    {
      "q": "A browser shows \"Not secure\" beside a web address. What does this most likely mean?",
      "answer": "The site is using HTTP",
      "wrong": [
        "The PC has a virus",
        "The Wi-Fi is off",
        "The monitor lacks HDCP"
      ],
      "why": "Browsers flag pages that load without encryption."
    }
  ]
},
{
  "acronym": "HTTPS",
  "name": "Hypertext Transfer Protocol Secure",
  "description": "The secure version of HTTP. It encrypts the connection between you and a website, so passwords and card numbers stay private.",
  "questions": [
    {
      "q": "A firewall must allow secure web browsing only. Which port should be opened?",
      "answer": "443",
      "wrong": [
        "80",
        "22",
        "25"
      ],
      "why": "HTTPS uses TCP 443."
    },
    {
      "q": "What does HTTPS use to encrypt traffic?",
      "answer": "TLS",
      "wrong": [
        "WEP",
        "SNMP",
        "NTP"
      ],
      "why": "TLS replaced the older SSL."
    },
    {
      "q": "A user gets certificate errors on every HTTPS site, but only on one PC. What should be checked first?",
      "answer": "The PC's date and time",
      "wrong": [
        "The monitor cable",
        "The printer driver",
        "The DHCP server"
      ],
      "why": "A wrong clock makes valid certificates look expired or not yet valid."
    }
  ]
},
{
  "acronym": "IaaS",
  "name": "Infrastructure as a Service",
  "description": "Renting basic computing parts, such as virtual servers, storage, and networks, from a cloud company. You install and look after the operating system and apps.",
  "questions": [
    {
      "q": "A company rents virtual servers and installs its own operating systems on them. Which cloud model is this?",
      "answer": "IaaS",
      "wrong": [
        "SaaS",
        "PaaS",
        "XaaS"
      ],
      "why": "The provider supplies hardware and virtualization. The customer manages the OS and up."
    },
    {
      "q": "In IaaS, who patches the guest operating system?",
      "answer": "The customer",
      "wrong": [
        "The cloud provider",
        "The ISP",
        "The software reseller"
      ],
      "why": "The provider's responsibility ends at the virtualization layer."
    },
    {
      "q": "Which is an example of IaaS?",
      "answer": "Amazon EC2 virtual machines",
      "wrong": [
        "Gmail",
        "Microsoft 365",
        "Dropbox"
      ],
      "why": "EC2 rents virtual machines. The others are finished applications (SaaS)."
    }
  ]
},
{
  "acronym": "IAM",
  "name": "Identity and Access Management",
  "description": "The tools and rules that control who can sign in and what they can use. It covers creating accounts, giving permissions, and removing access when people leave.",
  "questions": [
    {
      "q": "An employee moves from sales to finance. What should the IAM process do?",
      "answer": "Remove old permissions and add new ones",
      "wrong": [
        "Add finance access and keep sales access",
        "Create a shared account",
        "Leave access unchanged"
      ],
      "why": "Users should have only the access their current job needs."
    },
    {
      "q": "Which principle says users should get only the access needed for their work?",
      "answer": "Least privilege",
      "wrong": [
        "Implicit allow",
        "Round robin",
        "Open access"
      ],
      "why": "Least privilege limits the damage from mistakes and stolen accounts."
    },
    {
      "q": "An employee leaves the company. What is the first IAM action?",
      "answer": "Disable the account",
      "wrong": [
        "Wait 90 days",
        "Give the password to a coworker",
        "Rename the PC"
      ],
      "why": "Disabling it at once blocks access while preserving data."
    }
  ]
},
{
  "acronym": "IMAP",
  "name": "Internet Message Access Protocol",
  "description": "A way for email apps to read mail that stays on the server. Your messages and folders look the same on your phone, laptop, and tablet.",
  "note": "CompTIA's list prints \"Internet Mail Access Protocol\". The official protocol name is Internet Message Access Protocol.",
  "questions": [
    {
      "q": "A user reads email on a phone and a laptop and wants both to stay in sync. Which protocol should be set up?",
      "answer": "IMAP",
      "wrong": [
        "POP3",
        "SMTP",
        "SNMP"
      ],
      "why": "IMAP keeps mail on the server and syncs folders and read status."
    },
    {
      "q": "Which port does IMAP over TLS use?",
      "answer": "993",
      "wrong": [
        "143",
        "995",
        "587"
      ],
      "why": "Secure IMAP uses 993, plain IMAP uses 143, and secure POP3 uses 995."
    },
    {
      "q": "An IMAP user can receive mail but not send it. Which settings should be checked?",
      "answer": "SMTP server settings",
      "wrong": [
        "IMAP port number",
        "The DHCP lease",
        "The screen lock"
      ],
      "why": "IMAP only retrieves mail. SMTP sends it."
    }
  ]
},
{
  "acronym": "IOPS",
  "name": "Input/Output Operations Per Second",
  "description": "A measure of how many reads and writes a drive can do each second. Higher numbers mean better speed for lots of small tasks, such as databases.",
  "questions": [
    {
      "q": "A busy database is slow because its storage can't handle many small reads and writes. Which specification matters most?",
      "answer": "IOPS",
      "wrong": [
        "RPM of the case fan",
        "Screen resolution",
        "Cable length"
      ],
      "why": "Databases do many small random operations, which IOPS measures."
    },
    {
      "q": "Which storage type gives the highest IOPS?",
      "answer": "NVMe SSD",
      "wrong": [
        "7,200 RPM HDD",
        "Tape",
        "SATA SSD"
      ],
      "why": "NVMe uses PCIe lanes and deep queues, beating SATA SSDs and HDDs."
    },
    {
      "q": "Why do HDDs have much lower IOPS than SSDs?",
      "answer": "Their heads must move and platters must spin",
      "wrong": [
        "They hold more data",
        "They use NTFS",
        "They use less power"
      ],
      "why": "Mechanical movement adds delay to each random operation."
    }
  ]
},
{
  "acronym": "IoT",
  "name": "Internet of Things",
  "description": "Everyday objects that connect to the internet, such as smart lights, cameras, thermostats, and door locks. They are handy but often have weak security.",
  "questions": [
    {
      "q": "What is the best way to add smart cameras to a business network securely?",
      "answer": "Put them on a separate VLAN",
      "wrong": [
        "Put them on the server network",
        "Keep the default passwords",
        "Turn off the firewall"
      ],
      "why": "Segmentation stops a hacked IoT device from reaching important systems."
    },
    {
      "q": "What should be done first with a new smart device?",
      "answer": "Change the default password",
      "wrong": [
        "Share it on social media",
        "Disable updates",
        "Open every port"
      ],
      "why": "Default passwords are public and widely used by attackers."
    },
    {
      "q": "Which is an IoT device?",
      "answer": "A smart thermostat",
      "wrong": [
        "A patch panel",
        "A spreadsheet",
        "A paper shredder with no network"
      ],
      "why": "IoT devices are everyday objects with a network connection."
    }
  ]
},
{
  "acronym": "IP",
  "name": "Internet Protocol",
  "description": "The system of addresses that gets data to the right device across networks. Every device online has an IP address, like a mailing address.",
  "questions": [
    {
      "q": "Which of these is a private IPv4 address?",
      "answer": "172.16.5.10",
      "wrong": [
        "8.8.8.8",
        "172.40.1.1",
        "192.169.1.1"
      ],
      "why": "Private ranges are 10.0.0.0/8, 172.16.0.0-172.31.255.255, and 192.168.0.0/16."
    },
    {
      "q": "How long are IPv4 and IPv6 addresses?",
      "answer": "32 and 128 bits",
      "wrong": [
        "48 and 64 bits",
        "16 and 32 bits",
        "64 and 256 bits"
      ],
      "why": "IPv6's longer addresses solve the shortage of IPv4 addresses."
    },
    {
      "q": "A PC with IP 192.168.1.20 can reach local devices but not the internet. Which setting is most likely wrong?",
      "answer": "Default gateway",
      "wrong": [
        "Computer name",
        "Screen resolution",
        "MAC address"
      ],
      "why": "Traffic to other networks must go through the default gateway."
    }
  ]
},
{
  "acronym": "IPS",
  "name": "In-plane Switching",
  "description": "A type of LCD screen known for accurate colors and a clear picture from any angle. Designers and photographers often prefer it.",
  "note": "On security topics, IPS usually means Intrusion Prevention System, which blocks attacks on a network.",
  "questions": [
    {
      "q": "A graphic designer needs accurate color and wide viewing angles in an LCD monitor. Which panel type is best?",
      "answer": "IPS",
      "wrong": [
        "TN",
        "VA",
        "CRT"
      ],
      "why": "IPS leads LCD types for color and viewing angle."
    },
    {
      "q": "What is a traditional drawback of IPS compared with TN panels?",
      "answer": "Slower response time",
      "wrong": [
        "Poorer color",
        "Narrower viewing angles",
        "No digital input"
      ],
      "why": "TN panels have been faster and cheaper, though modern IPS panels have closed much of the gap."
    },
    {
      "q": "A security question describes an IPS on a network. What does that device do that an IDS doesn't?",
      "answer": "Blocks malicious traffic",
      "wrong": [
        "Assigns IP addresses",
        "Displays wider angles",
        "Prints reports only"
      ],
      "why": "An intrusion detection system only alerts. An intrusion prevention system also blocks."
    }
  ]
},
{
  "acronym": "IR",
  "name": "Infrared",
  "description": "Invisible light used to send short-range signals or sense heat. TV remotes use it, and it needs a clear line of sight.",
  "questions": [
    {
      "q": "A wireless remote stops working when someone stands in front of it. Which technology does it use?",
      "answer": "IR",
      "wrong": [
        "Bluetooth",
        "Wi-Fi",
        "RFID"
      ],
      "why": "Infrared needs line of sight. Radio signals pass around or through people."
    },
    {
      "q": "A technician wants to find an overheating component without touching it. Which tool helps?",
      "answer": "An IR thermometer or thermal camera",
      "wrong": [
        "A tone generator",
        "A loopback plug",
        "A cable stripper"
      ],
      "why": "These read heat given off as infrared light."
    },
    {
      "q": "Which is a limitation of IR for data transfer?",
      "answer": "Short range and line of sight",
      "wrong": [
        "It needs a SIM card",
        "It works only outdoors",
        "It needs an SSID"
      ],
      "why": "This is why Bluetooth and Wi-Fi replaced it for most data uses."
    }
  ]
},
{
  "acronym": "ISO",
  "name": "International Organization for Standardization",
  "description": "A worldwide group that writes standards so products and processes work the same everywhere. In IT, \"an ISO\" also means a file holding an exact copy of a disc.",
  "questions": [
    {
      "q": "A technician downloads a Windows .iso file. What is it?",
      "answer": "An image of an installation disc",
      "wrong": [
        "A driver update",
        "A compressed photo",
        "A log file"
      ],
      "why": "The name comes from ISO 9660, the CD file system standard."
    },
    {
      "q": "How can an ISO file be used to install an OS on a PC with no optical drive?",
      "answer": "Create a bootable USB drive from it",
      "wrong": [
        "Rename it to .exe",
        "Email it to the PC",
        "Print it"
      ],
      "why": "Tools such as the Media Creation Tool or Rufus write it to a USB drive."
    },
    {
      "q": "How can a virtual machine boot from an ISO file?",
      "answer": "Attach it as a virtual optical drive",
      "wrong": [
        "Copy it into the BIOS",
        "Convert it to a PDF",
        "Load it into VRAM"
      ],
      "why": "Hypervisors can mount an ISO file directly as a disc."
    }
  ]
},
{
  "acronym": "ISP",
  "name": "Internet Service Provider",
  "description": "The company that connects your home or business to the internet, such as a cable, phone, or fiber company.",
  "questions": [
    {
      "q": "A home router works for local devices, but no device reaches the internet. The modem shows no signal. Who should be contacted?",
      "answer": "The ISP",
      "wrong": [
        "The PC maker",
        "The browser developer",
        "The printer vendor"
      ],
      "why": "No signal at the modem points to a problem on the provider's side."
    },
    {
      "q": "What does an ISP normally assign to a home router?",
      "answer": "A public IP address",
      "wrong": [
        "A MAC address",
        "An SSID",
        "A private DNS name"
      ],
      "why": "Usually the WAN address comes from the ISP by DHCP."
    },
    {
      "q": "A user pays for 500 Mbps but gets 90 Mbps on wired and wireless. What should be tested before calling the ISP?",
      "answer": "Speed with a PC wired directly to the modem",
      "wrong": [
        "The printer's test page",
        "The monitor's refresh rate",
        "The battery health"
      ],
      "why": "This shows whether the problem is the ISP or the user's own equipment."
    }
  ]
},
{
  "acronym": "ITX",
  "name": "Information Technology eXtended",
  "description": "A family of very small motherboards for compact PCs. The most common is Mini-ITX, which usually has just one expansion slot.",
  "questions": [
    {
      "q": "What are the dimensions of a Mini-ITX motherboard?",
      "answer": "6.7 x 6.7 in",
      "wrong": [
        "9.6 x 9.6 in",
        "12 x 9.6 in",
        "4 x 4 in"
      ],
      "why": "9.6 x 9.6 in is microATX and 12 x 9.6 in is ATX."
    },
    {
      "q": "A customer wants a tiny home-theater PC. Which motherboard is the best fit?",
      "answer": "Mini-ITX",
      "wrong": [
        "ATX",
        "E-ATX",
        "microATX"
      ],
      "why": "Mini-ITX is made for small, quiet systems."
    },
    {
      "q": "What is a drawback of Mini-ITX boards?",
      "answer": "Usually only one expansion slot",
      "wrong": [
        "They can't use SSDs",
        "They need a server CPU",
        "They don't fit ATX cases"
      ],
      "why": "There is little room for cards or RAM slots. They do mount in larger ATX cases."
    }
  ]
},
{
  "acronym": "KVM",
  "name": "Keyboard-Video-Mouse",
  "description": "A switch that lets one keyboard, monitor, and mouse control several computers. You press a button to change between them.",
  "questions": [
    {
      "q": "A server room has four servers and room for only one monitor and keyboard. What should be installed?",
      "answer": "A KVM switch",
      "wrong": [
        "A patch panel",
        "A PoE switch",
        "A docking station"
      ],
      "why": "One set of controls can then be used for all four."
    },
    {
      "q": "A user with two PCs wants to use one set of peripherals on both. What is the simplest solution?",
      "answer": "A KVM switch",
      "wrong": [
        "A second desk",
        "A load balancer",
        "A RAID controller"
      ],
      "why": "A small desktop KVM switches everything with one button."
    },
    {
      "q": "What extra ability does a KVM over IP provide?",
      "answer": "Remote control across a network",
      "wrong": [
        "Faster CPUs",
        "More disk space",
        "Wireless charging"
      ],
      "why": "It works even before the operating system loads, for example to enter the BIOS."
    }
  ]
},
{
  "acronym": "LAN",
  "name": "Local Area Network",
  "description": "A network that covers a small area, such as a home, office, or school. It lets nearby devices share files, printers, and internet access.",
  "questions": [
    {
      "q": "Computers on one floor of an office are connected through a switch. Which type of network is this?",
      "answer": "LAN",
      "wrong": [
        "WAN",
        "MAN",
        "PAN"
      ],
      "why": "A LAN covers a single building or site."
    },
    {
      "q": "Which device connects a LAN to the internet?",
      "answer": "A router",
      "wrong": [
        "A switch",
        "A patch panel",
        "A hub"
      ],
      "why": "Routers pass traffic between networks. Switches connect devices within one."
    },
    {
      "q": "Which technology is most commonly used for wired LANs?",
      "answer": "Ethernet",
      "wrong": [
        "DSL",
        "Bluetooth",
        "Satellite"
      ],
      "why": "Ethernet over twisted-pair cable is the standard."
    }
  ]
},
{
  "acronym": "LC",
  "name": "Lucent Connector",
  "description": "A small fiber-optic connector with a clip like the one on a network cable. It is popular because two fit in a small space.",
  "questions": [
    {
      "q": "Which fiber connector is small, uses a latch, and is common on SFP modules?",
      "answer": "LC",
      "wrong": [
        "ST",
        "SC",
        "BNC"
      ],
      "why": "LC's small size suits high-density equipment."
    },
    {
      "q": "How does an LC connector compare with an SC connector?",
      "answer": "It is about half the size",
      "wrong": [
        "It is twice the size",
        "It is for coax",
        "It twists to lock"
      ],
      "why": "LC uses a 1.25 mm ferrule and SC uses 2.5 mm."
    },
    {
      "q": "A fiber link is down after the two LC plugs were reinserted separately. What should be tried first?",
      "answer": "Swap the transmit and receive plugs",
      "wrong": [
        "Replace the fiber with Cat 6",
        "Add a DHCP scope",
        "Clear the CMOS"
      ],
      "why": "Transmit at one end must connect to receive at the other."
    }
  ]
},
{
  "acronym": "LCD",
  "name": "Liquid Crystal Display",
  "description": "A flat screen that uses liquid crystals to shape a picture. The crystals make no light, so a light behind them is needed.",
  "questions": [
    {
      "q": "A laptop screen looks black, but a faint image shows under a flashlight. What has failed?",
      "answer": "The backlight",
      "wrong": [
        "The GPU",
        "The hard drive",
        "The webcam"
      ],
      "why": "The LCD still makes an image, but nothing is lighting it."
    },
    {
      "q": "Which older LCD part converts DC to AC for a fluorescent backlight?",
      "answer": "Inverter",
      "wrong": [
        "Digitizer",
        "Fuser",
        "Rectenna"
      ],
      "why": "CCFL backlights need an inverter. LED backlights don't."
    },
    {
      "q": "Which part of a touchscreen LCD senses finger touches?",
      "answer": "Digitizer",
      "wrong": [
        "Backlight",
        "Polarizer",
        "Inverter"
      ],
      "why": "The digitizer turns touches into input signals."
    }
  ]
},
{
  "acronym": "LDAP",
  "name": "Lightweight Directory Access Protocol",
  "description": "A way to look up and manage information in a company directory, such as user accounts and groups. Active Directory uses it.",
  "questions": [
    {
      "q": "Which port does LDAP use by default?",
      "answer": "389",
      "wrong": [
        "636",
        "443",
        "3389"
      ],
      "why": "LDAP uses 389. The encrypted version, LDAPS, uses 636."
    },
    {
      "q": "An app needs to look up users in Active Directory. Which protocol will it most likely use?",
      "answer": "LDAP",
      "wrong": [
        "SMTP",
        "NTP",
        "FTP"
      ],
      "why": "LDAP is the standard protocol for querying directories."
    },
    {
      "q": "An audit finds that directory lookups cross the network unencrypted. What should be used instead?",
      "answer": "LDAPS on port 636",
      "wrong": [
        "Telnet on port 23",
        "HTTP on port 80",
        "FTP on port 21"
      ],
      "why": "LDAPS protects directory traffic with TLS."
    }
  ]
},
{
  "acronym": "LED",
  "name": "Light-emitting Diode",
  "description": "A small, efficient light source. LEDs light up most modern screens and are used for status lights on computers and network gear.",
  "questions": [
    {
      "q": "What is the role of LEDs in an \"LED monitor\"?",
      "answer": "They provide the backlight for an LCD",
      "wrong": [
        "They replace the graphics card",
        "They detect touch",
        "They store color profiles"
      ],
      "why": "Most LED monitors are LCD panels lit by LEDs."
    },
    {
      "q": "What is an advantage of LED backlights over older CCFL ones?",
      "answer": "They use less power and are thinner",
      "wrong": [
        "They need an inverter",
        "They contain mercury",
        "They run hotter"
      ],
      "why": "LEDs don't need an inverter and last longer."
    },
    {
      "q": "A network port's link LED is off after a cable is plugged in. What does this suggest?",
      "answer": "There is no physical connection",
      "wrong": [
        "DNS is misconfigured",
        "The password is wrong",
        "The network is congested"
      ],
      "why": "No link light means a bad cable, a bad port, or a disabled or powered-off device."
    }
  ]
},
{
  "acronym": "LTE",
  "name": "Long-Term Evolution",
  "description": "A fast 4G mobile network standard. It gives phones and tablets internet access when there is no Wi-Fi.",
  "questions": [
    {
      "q": "LTE belongs to which generation of cellular technology?",
      "answer": "4G",
      "wrong": [
        "2G",
        "3G",
        "5G"
      ],
      "why": "LTE is marketed as 4G."
    },
    {
      "q": "A laptop needs internet access anywhere, without Wi-Fi or a phone. What should it have?",
      "answer": "A cellular (WWAN) card with an LTE plan",
      "wrong": [
        "A Bluetooth adapter",
        "An NFC reader",
        "A gigabit NIC"
      ],
      "why": "A WWAN card with a SIM connects straight to the cellular network."
    },
    {
      "q": "What is a benefit of 5G over LTE?",
      "answer": "Higher speed and lower latency",
      "wrong": [
        "It works without any towers",
        "It needs no SIM or eSIM",
        "It uses telephone wires"
      ],
      "why": "5G improves speed, delay, and capacity."
    }
  ]
},
{
  "acronym": "MAC",
  "name": "Media Access Control",
  "description": "A hardware address built into every network device. Switches use it to deliver data to the right device on a local network.",
  "questions": [
    {
      "q": "Which is a valid MAC address?",
      "answer": "3C:52:82:1A:9F:0B",
      "wrong": [
        "192.168.0.1",
        "2001:db8::1",
        "GH:12:34:56:78:9A"
      ],
      "why": "A MAC address is 48 bits, shown as 12 hex digits (0-9 and A-F)."
    },
    {
      "q": "Which device uses MAC addresses to forward traffic?",
      "answer": "A switch",
      "wrong": [
        "A router",
        "A modem",
        "A repeater"
      ],
      "why": "Switches keep a table of MAC addresses and ports. Routers use IP addresses."
    },
    {
      "q": "Why is MAC filtering considered weak Wi-Fi security?",
      "answer": "MAC addresses are easy to spoof",
      "wrong": [
        "It blocks all guests",
        "It slows the CPU",
        "It turns off encryption"
      ],
      "why": "An attacker can observe an allowed address and copy it."
    }
  ]
},
{
  "acronym": "MAN",
  "name": "Metropolitan Area Network",
  "description": "A network that covers a city or large campus. It is bigger than a LAN and smaller than a WAN.",
  "questions": [
    {
      "q": "A city links its libraries and offices with its own fiber across town. Which network type is this?",
      "answer": "MAN",
      "wrong": [
        "LAN",
        "PAN",
        "WLAN"
      ],
      "why": "A network covering one city or metro area is a MAN."
    },
    {
      "q": "Which list is in order from smallest to largest?",
      "answer": "PAN, LAN, MAN, WAN",
      "wrong": [
        "LAN, PAN, WAN, MAN",
        "MAN, LAN, PAN, WAN",
        "WAN, MAN, LAN, PAN"
      ],
      "why": "Personal, local, metropolitan, wide."
    },
    {
      "q": "Which medium is most suitable for a MAN between buildings several kilometers apart?",
      "answer": "Single-mode fiber",
      "wrong": [
        "Cat 6 cable",
        "Bluetooth",
        "USB cable"
      ],
      "why": "Single-mode fiber covers long distances. Copper Ethernet is limited to 100 m."
    }
  ]
},
{
  "acronym": "MBR",
  "name": "Master Boot Record",
  "description": "The older way of organizing partitions on a drive. It works with drives up to 2 TB and four primary partitions, and newer PCs use GPT instead.",
  "questions": [
    {
      "q": "What is the maximum number of primary partitions on an MBR disk?",
      "answer": "4",
      "wrong": [
        "1",
        "8",
        "128"
      ],
      "why": "One of the four can be an extended partition holding logical drives."
    },
    {
      "q": "What is the largest disk size that MBR can fully use?",
      "answer": "2 TB",
      "wrong": [
        "4 TB",
        "512 GB",
        "32 GB"
      ],
      "why": "Larger disks need GPT."
    },
    {
      "q": "An older BIOS-only PC must boot Windows from a 500 GB drive. Which partition style is required?",
      "answer": "MBR",
      "wrong": [
        "GPT",
        "exFAT",
        "Dynamic GPT"
      ],
      "why": "Windows can't boot from GPT in legacy BIOS mode."
    }
  ]
},
{
  "acronym": "MDM",
  "name": "Mobile Device Management",
  "description": "Software that lets a company control phones, tablets, and laptops from one place. It can push settings and apps, require passcodes, and erase lost devices.",
  "questions": [
    {
      "q": "A company phone with sensitive data is left in a taxi. What should the administrator do?",
      "answer": "Use MDM to lock or wipe it remotely",
      "wrong": [
        "Reset the office router",
        "Change the SSID",
        "Wait for it to be returned"
      ],
      "why": "Remote lock and wipe are core MDM features."
    },
    {
      "q": "How can IT make 300 phones all use a six-digit passcode?",
      "answer": "Push an MDM policy",
      "wrong": [
        "Email a polite request",
        "Set each phone by hand",
        "Change the DHCP scope"
      ],
      "why": "MDM applies and checks policies across all enrolled devices."
    },
    {
      "q": "A user's phone isn't getting company apps or Wi-Fi settings. What should be checked first?",
      "answer": "Whether it is enrolled in MDM",
      "wrong": [
        "Its case",
        "Its ringtone",
        "Its screen brightness"
      ],
      "why": "Only enrolled devices receive managed apps and profiles."
    }
  ]
},
{
  "acronym": "MDR",
  "name": "Managed Detection and Response",
  "description": "A service in which outside security experts watch your systems day and night. They look for attacks and help you respond.",
  "questions": [
    {
      "q": "A small company has no security staff but wants 24/7 threat monitoring and response. What should it buy?",
      "answer": "MDR",
      "wrong": [
        "A KVM",
        "A larger UPS",
        "An SDS"
      ],
      "why": "MDR provides people and tools as an outside service."
    },
    {
      "q": "What is the main difference between MDR and EDR?",
      "answer": "MDR is a service run by experts",
      "wrong": [
        "MDR is only for printers",
        "EDR has no software",
        "EDR is a type of firewall"
      ],
      "why": "EDR is a tool. MDR is a team that uses such tools for you."
    },
    {
      "q": "An MDR provider spots suspicious activity at 3 a.m. What would it most likely do?",
      "answer": "Investigate, contain, and notify the customer",
      "wrong": [
        "Wait for office hours",
        "Reimage every PC",
        "Replace the switches"
      ],
      "why": "Fast, round-the-clock response is the point of the service."
    }
  ]
},
{
  "acronym": "MFA",
  "name": "Multifactor Authentication",
  "description": "Proving who you are in two or more different ways, such as a password plus a code on your phone. A stolen password alone then isn't enough.",
  "questions": [
    {
      "q": "Which is an example of MFA?",
      "answer": "A password and a fingerprint",
      "wrong": [
        "A password and a PIN",
        "A PIN and a security question",
        "Two passwords"
      ],
      "why": "Factors must be different types. The other options are all things you know."
    },
    {
      "q": "A user gets repeated sign-in approval prompts they didn't start. What should they do?",
      "answer": "Deny them and report it",
      "wrong": [
        "Approve one to stop them",
        "Turn off MFA",
        "Ignore them forever"
      ],
      "why": "The attacker already has the password. This is called MFA fatigue. Change the password too."
    },
    {
      "q": "Which MFA method is generally weakest?",
      "answer": "SMS codes",
      "wrong": [
        "Authenticator app",
        "Hardware key",
        "Smart card"
      ],
      "why": "Text messages can be intercepted or stolen through SIM swapping."
    }
  ]
},
{
  "acronym": "MFP",
  "name": "Multifunction Printer",
  "description": "One machine that prints, scans, copies, and often faxes. It saves space and money in offices.",
  "questions": [
    {
      "q": "Users can print to an MFP, but scans to a network folder began failing after a password change. What is the likely cause?",
      "answer": "The MFP's saved credentials are out of date",
      "wrong": [
        "The toner is low",
        "The paper tray is empty",
        "The fuser is worn"
      ],
      "why": "Scan-to-folder signs in to the share with a stored account."
    },
    {
      "q": "Which feature should be used so confidential prints aren't left on a shared MFP?",
      "answer": "Secure print with a PIN or badge",
      "wrong": [
        "Draft mode",
        "Duplex printing",
        "Landscape mode"
      ],
      "why": "The job is held until the user signs in at the printer."
    },
    {
      "q": "What should be done to an MFP's internal storage before it is disposed of?",
      "answer": "Wipe or destroy it",
      "wrong": [
        "Leave it for the next owner",
        "Fill it with paper",
        "Convert it to exFAT"
      ],
      "why": "MFPs may keep copies of printed and scanned documents."
    }
  ]
},
{
  "acronym": "MMC",
  "name": "Microsoft Management Console",
  "description": "A Windows tool that holds other admin tools, called snap-ins, in one window. Device Manager and Disk Management are examples.",
  "questions": [
    {
      "q": "What are the tools added to MMC called?",
      "answer": "Snap-ins",
      "wrong": [
        "Widgets",
        "Plug-ins",
        "Drivers"
      ],
      "why": "You add snap-ins to build a custom console."
    },
    {
      "q": "Which command opens an empty console that can hold several admin tools?",
      "answer": "mmc",
      "wrong": [
        "msconfig",
        "regedit",
        "taskmgr"
      ],
      "why": "Run mmc, then use File > Add/Remove Snap-in."
    },
    {
      "q": "Which file opens the Disk Management snap-in directly?",
      "answer": "diskmgmt.msc",
      "wrong": [
        "devmgmt.msc",
        "eventvwr.msc",
        "services.msc"
      ],
      "why": ".msc files are saved consoles. devmgmt.msc opens Device Manager."
    }
  ]
},
{
  "acronym": "MNDA",
  "name": "Mutual Non-disclosure Agreement",
  "description": "A legal promise between two parties to keep each other's secrets. Both sides agree not to share what they learn.",
  "questions": [
    {
      "q": "Two companies plan a joint project and will share trade secrets with each other. Which document should they sign?",
      "answer": "MNDA",
      "wrong": [
        "AUP",
        "SLA",
        "EULA"
      ],
      "why": "Mutual means the duty to protect information applies both ways."
    },
    {
      "q": "How does an MNDA differ from a standard NDA?",
      "answer": "Both parties must keep secrets",
      "wrong": [
        "It covers only software",
        "It isn't legally binding",
        "It sets uptime targets"
      ],
      "why": "A one-way NDA binds only the party receiving the information."
    },
    {
      "q": "When should an MNDA be signed?",
      "answer": "Before confidential information is shared",
      "wrong": [
        "After the project ends",
        "Only if there is a leak",
        "When invoices are due"
      ],
      "why": "It protects only what is shared under its terms."
    }
  ]
},
{
  "acronym": "mSATA",
  "name": "Mini-serial Advanced Technology Attachment",
  "description": "A small, bare-circuit-board SSD used in older thin laptops. The newer M.2 type has replaced it.",
  "questions": [
    {
      "q": "Which form factor replaced mSATA in newer laptops?",
      "answer": "M.2",
      "wrong": [
        "3.5-inch SATA",
        "IDE",
        "PCI"
      ],
      "why": "M.2 is smaller, more flexible, and supports faster NVMe drives."
    },
    {
      "q": "What is the maximum speed of an mSATA drive?",
      "answer": "6 Gbps",
      "wrong": [
        "32 Gbps",
        "480 Mbps",
        "1.5 Mbps"
      ],
      "why": "It uses the SATA III interface, so it has the same limit."
    },
    {
      "q": "A technician has an mSATA SSD and a laptop with only an M.2 slot. What will happen?",
      "answer": "It will not fit",
      "wrong": [
        "It will run at NVMe speed",
        "It will work at half speed",
        "It will fit after a BIOS update"
      ],
      "why": "The connectors are different shapes. mSATA looks like a Mini PCIe card."
    }
  ]
},
{
  "acronym": "MX",
  "name": "Mail Exchange",
  "description": "A DNS record that says which server receives email for a domain. Without it, other mail servers don't know where to deliver.",
  "questions": [
    {
      "q": "A company moves to a new email provider, but mail still goes to the old one. Which record needs updating?",
      "answer": "MX",
      "wrong": [
        "A record for www",
        "CNAME",
        "PTR"
      ],
      "why": "MX records direct incoming mail for the domain."
    },
    {
      "q": "A domain has MX records with priorities 10 and 20. Which server is tried first?",
      "answer": "Priority 10",
      "wrong": [
        "Priority 20",
        "Both at once",
        "The newest one"
      ],
      "why": "The lowest number is preferred. The other is a backup."
    },
    {
      "q": "What must an MX record point to?",
      "answer": "A host name",
      "wrong": [
        "A MAC address",
        "A web page",
        "A port number"
      ],
      "why": "It points to a mail server's name, which then resolves to an IP address."
    }
  ]
},
{
  "acronym": "NAC",
  "name": "Network Access Control",
  "description": "A system that checks devices before letting them on the network. It can block or limit any that aren't approved or lack updates.",
  "questions": [
    {
      "q": "A laptop with outdated antivirus is placed on a restricted network when it connects. What did this?",
      "answer": "NAC",
      "wrong": [
        "NAT",
        "NTP",
        "DNS"
      ],
      "why": "NAC checks device health and can quarantine devices that fail."
    },
    {
      "q": "A company wants to stop visitors from plugging into any wall jack to reach the network. What should be used?",
      "answer": "NAC with 802.1X",
      "wrong": [
        "A longer DHCP lease",
        "QoS",
        "A second DNS server"
      ],
      "why": "802.1X makes devices authenticate before the port passes traffic."
    },
    {
      "q": "What does a NAC posture assessment check?",
      "answer": "Patches, antivirus, and firewall state",
      "wrong": [
        "The user's typing speed",
        "Cable color",
        "Monitor size"
      ],
      "why": "Posture means the security condition of the device."
    }
  ]
},
{
  "acronym": "NAS",
  "name": "Network Access Server",
  "description": "A server that acts as the gateway for remote users joining a network, for example over dial-up or VPN. It passes their logins to a server such as RADIUS to be checked.",
  "note": "You will more often see NAS mean Network-attached Storage: a small file server that shares drives over the network.",
  "questions": [
    {
      "q": "In a RADIUS setup, what does the network access server do?",
      "answer": "Passes user credentials to the RADIUS server",
      "wrong": [
        "Stores family photos",
        "Assigns printer drivers",
        "Resolves domain names"
      ],
      "why": "The access server is the RADIUS client. The RADIUS server makes the decision."
    },
    {
      "q": "A home user wants one device to store files for every PC in the house. Which meaning of NAS fits?",
      "answer": "Network-attached storage",
      "wrong": [
        "Network access server",
        "Network address system",
        "Native application service"
      ],
      "why": "A network-attached storage box shares files over the LAN."
    },
    {
      "q": "Which protocol would Windows PCs most likely use to open files on a network-attached storage device?",
      "answer": "SMB",
      "wrong": [
        "SMTP",
        "SNMP",
        "RDP"
      ],
      "why": "SMB is the standard Windows file-sharing protocol."
    }
  ]
},
{
  "acronym": "NAT",
  "name": "Network Address Translation",
  "description": "A router feature that lets many private devices share one public IP address. It swaps the addresses as traffic goes out and comes back.",
  "note": "CompTIA's list prints \"Network Access Translation\". The standard term is Network Address Translation.",
  "questions": [
    {
      "q": "A home has 12 devices but one public IP address. What lets them all go online?",
      "answer": "NAT",
      "wrong": [
        "DNS",
        "QoS",
        "STP"
      ],
      "why": "The router translates private addresses to the one public address."
    },
    {
      "q": "Outside users must reach a web server behind a NAT router. What should be configured?",
      "answer": "Port forwarding",
      "wrong": [
        "A guest SSID",
        "APIPA",
        "A longer DHCP lease"
      ],
      "why": "It sends traffic arriving on a chosen port to an internal device."
    },
    {
      "q": "Which address would NAT need to translate before traffic goes onto the internet?",
      "answer": "10.0.5.12",
      "wrong": [
        "1.1.1.1",
        "8.8.4.4",
        "172.32.0.1"
      ],
      "why": "10.0.0.0/8 is private and can't be routed on the internet. 172.32.0.1 is outside the private range."
    }
  ]
},
{
  "acronym": "NDA",
  "name": "Non-disclosure Agreement",
  "description": "A legal promise not to share private information. Workers and contractors often sign one before seeing company secrets.",
  "questions": [
    {
      "q": "A contractor will see unreleased product designs. What should be signed first?",
      "answer": "NDA",
      "wrong": [
        "SLA",
        "AUP only",
        "EULA"
      ],
      "why": "An NDA legally protects confidential information."
    },
    {
      "q": "A technician under an NDA is asked by a friend about a client's new product. What should the technician do?",
      "answer": "Decline to discuss it",
      "wrong": [
        "Share only the main points",
        "Send a photo",
        "Post it anonymously"
      ],
      "why": "Any sharing would break the agreement."
    },
    {
      "q": "What could happen if someone breaks an NDA?",
      "answer": "Legal action",
      "wrong": [
        "Slower internet",
        "An expired IP lease",
        "A void hardware warranty"
      ],
      "why": "An NDA is an enforceable contract."
    }
  ]
},
{
  "acronym": "NetBIOS",
  "name": "Network Basic Input/Output System",
  "description": "An old system that lets Windows computers find each other by name on a local network. DNS does this job today.",
  "questions": [
    {
      "q": "Which ports are used by NetBIOS over TCP/IP?",
      "answer": "137-139",
      "wrong": [
        "20-21",
        "67-68",
        "161-162"
      ],
      "why": "137 is for names, 138 for datagrams, and 139 for sessions."
    },
    {
      "q": "What is the maximum usable length of a NetBIOS computer name?",
      "answer": "15 characters",
      "wrong": [
        "8 characters",
        "63 characters",
        "255 characters"
      ],
      "why": "Names have 16 characters, but the last is reserved for the service type."
    },
    {
      "q": "Which Windows command shows NetBIOS name and session information?",
      "answer": "nbtstat",
      "wrong": [
        "tracert",
        "sfc",
        "gpupdate"
      ],
      "why": "nbtstat displays NetBIOS over TCP/IP statistics and name tables."
    }
  ]
},
{
  "acronym": "NFC",
  "name": "Near-field Communication",
  "description": "Very short-range wireless that works when devices almost touch. It is used for tap-to-pay, door badges, and quick pairing.",
  "questions": [
    {
      "q": "A customer taps a phone on a payment terminal. Which technology is used?",
      "answer": "NFC",
      "wrong": [
        "GPS",
        "Infrared",
        "Wi-Fi"
      ],
      "why": "Mobile payments use NFC."
    },
    {
      "q": "What is the typical working range of NFC?",
      "answer": "About 4 cm",
      "wrong": [
        "About 10 m",
        "About 100 m",
        "About 1 km"
      ],
      "why": "The very short range helps keep payments secure."
    },
    {
      "q": "A user's tap-to-pay stopped working, but calls and Wi-Fi are fine. What should be checked first?",
      "answer": "That NFC is turned on",
      "wrong": [
        "The SIM card",
        "The router firmware",
        "The microphone"
      ],
      "why": "Check the setting, then for a thick or metal case blocking the signal."
    }
  ]
},
{
  "acronym": "NIC",
  "name": "Network Interface Card",
  "description": "The part that connects a computer to a network, either built in or added as a card. Each one has its own MAC address.",
  "questions": [
    {
      "q": "A desktop's built-in Ethernet port has failed. What is the cheapest reliable repair?",
      "answer": "Install a PCIe or USB NIC",
      "wrong": [
        "Replace the motherboard",
        "Replace the CPU",
        "Reinstall Windows"
      ],
      "why": "An add-in network adapter replaces the failed port."
    },
    {
      "q": "Which tool tests whether a NIC can send and receive on its own?",
      "answer": "A loopback plug",
      "wrong": [
        "A crimper",
        "A punchdown tool",
        "A Wi-Fi analyzer"
      ],
      "why": "It sends the outgoing signal straight back into the port."
    },
    {
      "q": "A gigabit NIC connects at only 100 Mbps. What should be checked first?",
      "answer": "The network cable",
      "wrong": [
        "The web browser",
        "The monitor",
        "The CMOS battery"
      ],
      "why": "Gigabit needs all four wire pairs. A damaged or old cable often falls back to 100 Mbps."
    }
  ]
},
{
  "acronym": "NTFS",
  "name": "New Technology File System",
  "description": "The standard file system for Windows drives. It supports permissions, encryption, compression, and very large files.",
  "questions": [
    {
      "q": "Which file system is needed to set permissions on individual files in Windows?",
      "answer": "NTFS",
      "wrong": [
        "FAT32",
        "exFAT",
        "ISO 9660"
      ],
      "why": "FAT32 and exFAT have no file permissions."
    },
    {
      "q": "A user has Full Control on a share but Read on the NTFS folder. What access do they have over the network?",
      "answer": "Read",
      "wrong": [
        "Full Control",
        "Modify",
        "No access"
      ],
      "why": "When share and NTFS permissions combine, the more restrictive one applies."
    },
    {
      "q": "Which NTFS feature helps recover from a sudden power loss?",
      "answer": "Journaling",
      "wrong": [
        "Compression",
        "Disk quotas",
        "Shortcuts"
      ],
      "why": "The journal records changes, so incomplete ones can be repaired."
    }
  ]
},
{
  "acronym": "NTP",
  "name": "Network Time Protocol",
  "description": "Keeps the clocks on all devices in a network matching. Correct time matters for logins, security certificates, and logs.",
  "questions": [
    {
      "q": "Which port does NTP use?",
      "answer": "UDP 123",
      "wrong": [
        "TCP 143",
        "UDP 53",
        "TCP 110"
      ],
      "why": "NTP uses UDP 123."
    },
    {
      "q": "Domain logins fail on a PC whose clock is 20 minutes off. What should be fixed?",
      "answer": "Its NTP time synchronization",
      "wrong": [
        "Its screen resolution",
        "Its MX record",
        "Its printer driver"
      ],
      "why": "Kerberos logins normally allow only five minutes of difference."
    },
    {
      "q": "Logs from several servers can't be matched because their times differ. What would solve this?",
      "answer": "Pointing them all to the same NTP server",
      "wrong": [
        "Giving them more RAM",
        "Renaming them",
        "Using longer passwords"
      ],
      "why": "A common time source makes events line up."
    }
  ]
},
{
  "acronym": "NVMe",
  "name": "Non-volatile Memory Express",
  "description": "A very fast way for SSDs to talk to the computer, using PCIe lanes. It is several times faster than older SATA SSDs.",
  "questions": [
    {
      "q": "A customer wants the fastest boot drive. Which should be recommended?",
      "answer": "An NVMe M.2 SSD",
      "wrong": [
        "A SATA SSD",
        "A 7,200 RPM HDD",
        "A USB flash drive"
      ],
      "why": "NVMe over PCIe far exceeds SATA's 6 Gbps limit."
    },
    {
      "q": "An M.2 NVMe drive isn't detected in a laptop's M.2 slot. What is a likely reason?",
      "answer": "The slot supports only SATA drives",
      "wrong": [
        "The drive needs a SATA power cable",
        "NVMe needs an HDMI port",
        "The drive is too fast for Windows"
      ],
      "why": "M.2 is just the shape. A slot may support SATA, NVMe, or both."
    },
    {
      "q": "Which bus does NVMe use?",
      "answer": "PCIe",
      "wrong": [
        "SATA",
        "USB",
        "IDE"
      ],
      "why": "Connecting over PCIe is what gives NVMe its speed."
    }
  ]
},
{
  "acronym": "OEM",
  "name": "Original Equipment Manufacturer",
  "description": "A company that makes products or parts, often sold by others. An \"OEM\" part comes from the device's own maker, and an OEM Windows license stays with the PC it came on.",
  "questions": [
    {
      "q": "A customer wants to move the OEM Windows license from an old PC to a new one. What should the technician say?",
      "answer": "OEM licenses stay with the original PC",
      "wrong": [
        "It can be moved any number of times",
        "It works on two PCs",
        "It must be moved within 30 days"
      ],
      "why": "A retail license can be transferred. An OEM license can't."
    },
    {
      "q": "What is an advantage of using an OEM laptop battery?",
      "answer": "It is designed and tested for that device",
      "wrong": [
        "It is always the cheapest",
        "It never wears out",
        "It fits every laptop"
      ],
      "why": "OEM parts give the best compatibility and are safest for the warranty."
    },
    {
      "q": "Where is the best place to get drivers for a brand-name laptop?",
      "answer": "The OEM's support website",
      "wrong": [
        "A random driver download site",
        "A pop-up ad",
        "A forum attachment"
      ],
      "why": "The maker provides tested drivers for the exact model."
    }
  ]
},
{
  "acronym": "OLED",
  "name": "Organic Light-emitting Diode",
  "description": "A screen in which every pixel makes its own light. This gives true blacks and vivid colors, but images left on too long can burn in.",
  "questions": [
    {
      "q": "Why can an OLED show deeper blacks than an LCD?",
      "answer": "Its pixels can turn off completely",
      "wrong": [
        "It has a stronger backlight",
        "It uses an inverter",
        "It has a lower resolution"
      ],
      "why": "There is no backlight to leak through dark areas."
    },
    {
      "q": "A phone used as a store display shows a faint, permanent logo. What is this?",
      "answer": "Burn-in",
      "wrong": [
        "A dead backlight",
        "Dead pixels",
        "Digitizer failure"
      ],
      "why": "Static images can wear OLED pixels unevenly."
    },
    {
      "q": "Which part does an OLED screen not need?",
      "answer": "A backlight",
      "wrong": [
        "Pixels",
        "A power source",
        "A display cable"
      ],
      "why": "Each pixel lights itself, so the screen can be thinner."
    }
  ]
},
{
  "acronym": "ONT",
  "name": "Optical Network Terminal",
  "description": "The box that turns a fiber provider's light signal into a regular Ethernet connection. It does for fiber what a modem does for cable.",
  "questions": [
    {
      "q": "A customer gets fiber internet to the home. Which device connects the fiber line to the router?",
      "answer": "ONT",
      "wrong": [
        "Cable modem",
        "DSL filter",
        "KVM"
      ],
      "why": "The ONT converts optical signals to electrical Ethernet."
    },
    {
      "q": "Fiber internet is down, and the ONT shows a red \"loss of signal\" light. What should be done?",
      "answer": "Contact the ISP",
      "wrong": [
        "Replace the PC's NIC",
        "Reset the browser",
        "Change the SSID"
      ],
      "why": "No light signal means a fault on the fiber line, which the provider must fix."
    },
    {
      "q": "What usually connects a home router to an ONT?",
      "answer": "An Ethernet cable",
      "wrong": [
        "A coaxial cable with F-type ends only",
        "A telephone cable",
        "A VGA cable"
      ],
      "why": "The router's WAN port connects to the ONT's Ethernet port."
    }
  ]
},
{
  "acronym": "OS",
  "name": "Operating System",
  "description": "The main software that runs a computer and lets you use apps and hardware. Windows, macOS, Linux, Android, and iOS are examples.",
  "questions": [
    {
      "q": "Which is a main job of an operating system?",
      "answer": "Managing hardware and running applications",
      "wrong": [
        "Supplying electrical power",
        "Cooling the CPU",
        "Assigning public IP addresses"
      ],
      "why": "The OS sits between the hardware and the software."
    },
    {
      "q": "A 32-bit OS is installed on a PC with 16 GB of RAM. About how much can it use?",
      "answer": "4 GB",
      "wrong": [
        "8 GB",
        "16 GB",
        "2 TB"
      ],
      "why": "32-bit addressing is limited to about 4 GB. A 64-bit OS is needed for more."
    },
    {
      "q": "What should be done before a major OS upgrade?",
      "answer": "Back up data and check compatibility",
      "wrong": [
        "Remove the RAM",
        "Format the backup drive",
        "Disable the power supply"
      ],
      "why": "Backups protect against failure, and compatibility checks avoid broken apps."
    }
  ]
},
{
  "acronym": "OTP",
  "name": "One-time Password (or Passcode)",
  "description": "A code that works for a single login only. You may get it by text, app, or key fob, and a stolen code soon becomes useless.",
  "questions": [
    {
      "q": "Why is an OTP safer than a normal password?",
      "answer": "It can't be reused",
      "wrong": [
        "It is easier to guess",
        "It never expires",
        "It is always longer"
      ],
      "why": "A captured code is no good after it has been used or has expired."
    },
    {
      "q": "A caller claiming to be the bank asks a user to read out an OTP. What is happening?",
      "answer": "Social engineering",
      "wrong": [
        "A normal security check",
        "A software update",
        "A DNS failure"
      ],
      "why": "Real companies never ask for these codes."
    },
    {
      "q": "An OTP sent to a phone proves which factor?",
      "answer": "Something you have",
      "wrong": [
        "Something you know",
        "Something you are",
        "Something you do"
      ],
      "why": "It shows that you have the phone or token."
    }
  ]
},
{
  "acronym": "PaaS",
  "name": "Platform as a Service",
  "description": "A cloud service that gives developers a ready-made place to build and run apps. The provider takes care of the servers and operating system.",
  "questions": [
    {
      "q": "Developers want to deploy code without managing the OS or servers. Which cloud model fits best?",
      "answer": "PaaS",
      "wrong": [
        "IaaS",
        "SaaS",
        "On-premises"
      ],
      "why": "The provider runs the platform, and the customer manages only its apps and data."
    },
    {
      "q": "In PaaS, what is the customer responsible for?",
      "answer": "Its application and data",
      "wrong": [
        "Physical servers",
        "OS patching",
        "Data center cooling"
      ],
      "why": "Everything beneath the application is the provider's job."
    },
    {
      "q": "Which is an example of PaaS?",
      "answer": "Azure App Service",
      "wrong": [
        "Gmail",
        "A bare virtual machine",
        "Zoom"
      ],
      "why": "App Service hosts web apps on a managed platform. Gmail and Zoom are SaaS."
    }
  ]
},
{
  "acronym": "PAM",
  "name": "Privileged Access Management",
  "description": "Tools that protect powerful admin accounts. They store admin passwords safely, give access only when needed, and record what was done.",
  "questions": [
    {
      "q": "A company wants admin passwords kept in a vault and checked out only when needed. What should it use?",
      "answer": "PAM",
      "wrong": [
        "MDM",
        "QoS",
        "DHCP"
      ],
      "why": "PAM controls, rotates, and audits privileged credentials."
    },
    {
      "q": "What is \"just-in-time\" access in PAM?",
      "answer": "Admin rights granted briefly, when needed",
      "wrong": [
        "Permanent rights for all staff",
        "Rights given after an incident",
        "Access on delivery of a new PC"
      ],
      "why": "Short-lived rights leave less for an attacker to steal."
    },
    {
      "q": "Which account is PAM most concerned with?",
      "answer": "Domain administrator",
      "wrong": [
        "Guest",
        "A standard user",
        "A kiosk account"
      ],
      "why": "Privileged accounts do the most damage if misused."
    }
  ]
},
{
  "acronym": "PAN",
  "name": "Personal Area Network",
  "description": "A very small network around one person, such as a phone linked to a watch and earbuds. It usually uses Bluetooth.",
  "questions": [
    {
      "q": "A user's phone is connected to a smartwatch and wireless earbuds. Which network type is this?",
      "answer": "PAN",
      "wrong": [
        "LAN",
        "WAN",
        "MAN"
      ],
      "why": "It covers a few meters around one person."
    },
    {
      "q": "Which technology is most often used for a PAN?",
      "answer": "Bluetooth",
      "wrong": [
        "Fiber",
        "DSL",
        "LTE"
      ],
      "why": "Bluetooth is made for short-range device links."
    },
    {
      "q": "What is the typical range of a common Bluetooth (Class 2) PAN device?",
      "answer": "About 10 m",
      "wrong": [
        "About 100 cm at most",
        "About 500 m",
        "About 5 km"
      ],
      "why": "Most phones and headsets are Class 2, with a range of about 10 m (33 ft)."
    }
  ]
},
{
  "acronym": "PC",
  "name": "Personal Computer",
  "description": "A computer meant for one person to use at a time. The term often means a desktop or laptop running Windows.",
  "questions": [
    {
      "q": "A PC has no lights or fans when switched on. What should be checked first?",
      "answer": "The outlet and power cable",
      "wrong": [
        "The hard drive",
        "The web browser",
        "The RAM timings"
      ],
      "why": "Start with the simplest external cause before opening the case."
    },
    {
      "q": "Which upgrade most improves the everyday speed of an older PC that uses an HDD?",
      "answer": "Replacing the HDD with an SSD",
      "wrong": [
        "Replacing the case",
        "Adding a second monitor",
        "A longer power cord"
      ],
      "why": "An SSD greatly cuts boot and load times."
    },
    {
      "q": "What should be done before opening a desktop PC to replace a part?",
      "answer": "Shut it down and unplug it",
      "wrong": [
        "Leave it in sleep mode",
        "Raise the fan speed",
        "Remove the monitor's stand"
      ],
      "why": "Disconnecting power protects both the technician and the parts."
    }
  ]
},
{
  "acronym": "PCI",
  "name": "Peripheral Component Interconnect",
  "description": "An older type of motherboard slot for adding cards, such as sound or network cards. The faster PCI Express has replaced it.",
  "note": "In security topics, PCI often refers to PCI DSS, the Payment Card Industry rules for handling card data.",
  "questions": [
    {
      "q": "What replaced the PCI slot on modern motherboards?",
      "answer": "PCIe",
      "wrong": [
        "AGP",
        "ISA",
        "SATA"
      ],
      "why": "PCI Express is far faster."
    },
    {
      "q": "How does PCI send data, compared with PCIe?",
      "answer": "In parallel on a shared bus",
      "wrong": [
        "In serial on dedicated lanes",
        "By radio",
        "By light"
      ],
      "why": "Cards on a PCI bus share its bandwidth. Each PCIe card has its own lanes."
    },
    {
      "q": "A user has an old PCI sound card and a motherboard with only PCIe slots. What is the best option?",
      "answer": "Use a PCIe or USB sound card",
      "wrong": [
        "Force the card into an x1 slot",
        "Trim the card's edge",
        "Update the BIOS"
      ],
      "why": "The slots aren't physically or electrically compatible."
    }
  ]
},
{
  "acronym": "PCIe",
  "name": "Peripheral Component Interconnect Express",
  "description": "The fast slots on a motherboard for graphics cards, SSDs, and other cards. Sizes like x1 and x16 show how many data lanes they have.",
  "questions": [
    {
      "q": "A PCIe x4 card is placed in an open x16 slot. What will happen?",
      "answer": "It works at x4",
      "wrong": [
        "It will not fit",
        "It works at x16",
        "It damages the slot"
      ],
      "why": "Smaller cards work in larger slots, using the lanes that they have."
    },
    {
      "q": "How does each new PCIe generation compare with the last?",
      "answer": "It about doubles bandwidth per lane",
      "wrong": [
        "It removes backward compatibility",
        "It halves the voltage",
        "It adds analog video"
      ],
      "why": "PCIe 5.0 offers roughly twice the per-lane speed of 4.0."
    },
    {
      "q": "A PCIe 4.0 graphics card is installed in a PCIe 3.0 slot. What is expected?",
      "answer": "It runs at PCIe 3.0 speed",
      "wrong": [
        "It doesn't power on",
        "It needs an adapter",
        "It upgrades the slot"
      ],
      "why": "PCIe is backward compatible and uses the highest speed both sides support."
    }
  ]
},
{
  "acronym": "PCL",
  "name": "Printer Command Language",
  "description": "A language that tells a printer how to print a page, created by HP. It is fast and works well for everyday office documents.",
  "questions": [
    {
      "q": "A printer outputs pages of random symbols after a driver change. What is the most likely cause?",
      "answer": "The wrong driver, such as PCL instead of PostScript",
      "wrong": [
        "Low toner",
        "A worn pickup roller",
        "A paper jam"
      ],
      "why": "Garbled text usually means the printer is receiving a language it doesn't understand."
    },
    {
      "q": "Which page description language is preferred for professional graphics and publishing?",
      "answer": "PostScript",
      "wrong": [
        "PCL",
        "HTML",
        "SQL"
      ],
      "why": "PostScript gives consistent results across devices. PCL is faster for office printing."
    },
    {
      "q": "Which company developed PCL?",
      "answer": "HP",
      "wrong": [
        "Adobe",
        "Microsoft",
        "Canon"
      ],
      "why": "Adobe developed PostScript."
    }
  ]
},
{
  "acronym": "PII",
  "name": "Personally Identifiable Information",
  "description": "Any information that can identify a person, such as a name, address, or Social Security number. Laws often require companies to protect it.",
  "questions": [
    {
      "q": "Which is PII?",
      "answer": "A passport number",
      "wrong": [
        "A subnet mask",
        "A printer model",
        "A Windows version"
      ],
      "why": "A passport number points to one specific person."
    },
    {
      "q": "A technician finds a customer's tax forms open on a PC being repaired. What should the technician do?",
      "answer": "Not read them and continue only with the repair",
      "wrong": [
        "Copy them for reference",
        "Show a coworker",
        "Post about it"
      ],
      "why": "Respect privacy and handle PII only as needed."
    },
    {
      "q": "A company is discarding old drives that held PII. Which method is best?",
      "answer": "Certified destruction or a secure wipe",
      "wrong": [
        "Deleting the files",
        "A quick format",
        "Emptying the Recycle Bin"
      ],
      "why": "Deleted and quick-formatted data can often be recovered."
    }
  ]
},
{
  "acronym": "PIN",
  "name": "Personal Identification Number",
  "description": "A short number used to prove who you are, such as at an ATM or on a phone lock screen.",
  "questions": [
    {
      "q": "Which authentication factor is a PIN?",
      "answer": "Something you know",
      "wrong": [
        "Something you have",
        "Something you are",
        "Somewhere you are"
      ],
      "why": "It is memorized, like a password."
    },
    {
      "q": "Why is a Windows Hello PIN safer than a password if someone learns it?",
      "answer": "It works only on that one device",
      "wrong": [
        "It is sent to every PC",
        "It is always longer",
        "It never locks out"
      ],
      "why": "The PIN is tied to the device and never sent over the network."
    },
    {
      "q": "What best protects a phone against someone guessing the PIN?",
      "answer": "Lockout or wipe after failed attempts",
      "wrong": [
        "A darker wallpaper",
        "A larger SIM",
        "A faster charger"
      ],
      "why": "Limiting tries defeats guessing."
    }
  ]
},
{
  "acronym": "PIV",
  "name": "Personal Identity Verification",
  "description": "A smart ID card for US federal government workers. It is used to enter buildings and sign in to computers.",
  "questions": [
    {
      "q": "Who mainly uses PIV cards?",
      "answer": "US federal employees and contractors",
      "wrong": [
        "Retail customers",
        "Home Wi-Fi users",
        "Gamers"
      ],
      "why": "PIV is the federal civilian standard. The military equivalent is the CAC."
    },
    {
      "q": "What does a user normally enter with a PIV card to sign in?",
      "answer": "A PIN",
      "wrong": [
        "A Wi-Fi password",
        "A product key",
        "A MAC address"
      ],
      "why": "The card and PIN together make two factors."
    },
    {
      "q": "A PIV card opens doors but won't sign in on one PC. Other PCs accept it. What is the most likely cause?",
      "answer": "A faulty card reader or driver on that PC",
      "wrong": [
        "An expired card",
        "A wrong building address",
        "A full mailbox"
      ],
      "why": "The card works elsewhere, so the fault is on that PC."
    }
  ]
},
{
  "acronym": "PoE",
  "name": "Power over Ethernet",
  "description": "Sends electricity and data over the same network cable. It powers devices like Wi-Fi access points, cameras, and desk phones without a separate plug.",
  "questions": [
    {
      "q": "An IP camera must be installed where there is no power outlet. What is the best solution?",
      "answer": "Use a PoE switch",
      "wrong": [
        "Use a longer USB cable",
        "Use a coax splitter",
        "Use a KVM"
      ],
      "why": "PoE runs the camera through its network cable."
    },
    {
      "q": "A PoE camera must work with an existing switch that has no PoE. What should be added?",
      "answer": "A PoE injector",
      "wrong": [
        "A DNS server",
        "A media converter for fiber",
        "A DSL filter"
      ],
      "why": "An injector adds power to the cable between the switch and the device."
    },
    {
      "q": "Which standard provides up to 30 W per port (PoE+)?",
      "answer": "802.3at",
      "wrong": [
        "802.3af",
        "802.11ac",
        "802.1X"
      ],
      "why": "802.3af provides about 15 W, 802.3at about 30 W, and 802.3bt up to 90 W or more."
    }
  ]
},
{
  "acronym": "POP",
  "name": "Post Office Protocol",
  "description": "An older way to get email that downloads messages to one device and usually removes them from the server. POP3 is the current version.",
  "questions": [
    {
      "q": "A user's email vanishes from the phone after the desktop checks mail. What is the likely cause?",
      "answer": "The desktop uses POP3 and removes server copies",
      "wrong": [
        "The phone uses SMTP",
        "The mailbox is encrypted",
        "The DNS record is wrong"
      ],
      "why": "Switching to IMAP keeps mail on the server for every device."
    },
    {
      "q": "Which port does POP3 use without encryption?",
      "answer": "110",
      "wrong": [
        "25",
        "143",
        "443"
      ],
      "why": "POP3 uses 110, or 995 with TLS."
    },
    {
      "q": "Which user is POP3 best suited to?",
      "answer": "Someone who reads mail offline on one PC",
      "wrong": [
        "Someone with three synced devices",
        "A team sharing a mailbox",
        "A webmail-only user"
      ],
      "why": "Messages are stored locally, so they can be read without internet."
    }
  ]
},
{
  "acronym": "POST",
  "name": "Power-on Self-test",
  "description": "A quick hardware check a computer runs every time it is turned on. If something is wrong, it may beep, flash lights, or show a code.",
  "questions": [
    {
      "q": "A PC beeps several times and shows no picture when turned on. What should be done?",
      "answer": "Look up the beep code for that motherboard",
      "wrong": [
        "Reinstall Windows",
        "Replace the keyboard",
        "Run Disk Cleanup"
      ],
      "why": "Beep patterns identify the failed part and differ by maker."
    },
    {
      "q": "When does POST run?",
      "answer": "Before the operating system loads",
      "wrong": [
        "After sign-in",
        "During Windows Update",
        "When an app closes"
      ],
      "why": "It is run by the BIOS/UEFI."
    },
    {
      "q": "A PC fails POST right after a RAM upgrade. What is the best first step?",
      "answer": "Reseat the RAM",
      "wrong": [
        "Replace the SSD",
        "Update Windows",
        "Change the DNS server"
      ],
      "why": "Check the most recent change first. A module may not be fully clicked in."
    }
  ]
},
{
  "acronym": "PSU",
  "name": "Power Supply Unit",
  "description": "The box in a computer that turns wall power into the low voltages the parts need. It must supply enough watts for everything inside.",
  "questions": [
    {
      "q": "Which DC voltages does an ATX PSU mainly supply?",
      "answer": "3.3 V, 5 V, and 12 V",
      "wrong": [
        "110 V and 220 V",
        "1.1 V and 1.35 V",
        "24 V and 48 V"
      ],
      "why": "The 12 V line feeds the CPU and GPU."
    },
    {
      "q": "A PC smells of burning and won't turn on. What should be done with a failed PSU?",
      "answer": "Replace the whole unit",
      "wrong": [
        "Open it and swap the fuse",
        "Run it without a case",
        "Spray it with water"
      ],
      "why": "PSU capacitors can hold a dangerous charge, so never open one."
    },
    {
      "q": "What does an 80 Plus rating describe?",
      "answer": "Energy efficiency",
      "wrong": [
        "Maximum noise",
        "Case size",
        "Number of fans"
      ],
      "why": "A certified unit is at least 80% efficient at set loads."
    }
  ]
},
{
  "acronym": "PUP",
  "name": "Potentially Unwanted Program",
  "description": "Software you probably didn't mean to install, such as toolbars or ad programs. It often comes hidden with free downloads.",
  "questions": [
    {
      "q": "After installing a free video converter, a user has a new toolbar and a different home page. What is this?",
      "answer": "A PUP",
      "wrong": [
        "A rootkit",
        "A BSOD",
        "A DDoS"
      ],
      "why": "PUPs are often bundled with free software."
    },
    {
      "q": "How can a user best avoid PUPs?",
      "answer": "Use official sources and custom install options",
      "wrong": [
        "Install everything offered",
        "Turn off antivirus",
        "Use HTTP sites"
      ],
      "why": "Custom installation shows the extra programs so that they can be unchecked."
    },
    {
      "q": "How does a PUP differ from typical malware?",
      "answer": "The user often agreed to it unknowingly",
      "wrong": [
        "It always encrypts files",
        "It can't be removed",
        "It affects only servers"
      ],
      "why": "Consent is usually buried in the installer's terms."
    }
  ]
},
{
  "acronym": "PXE",
  "name": "Preboot eXecution Environment",
  "description": "Lets a computer start up from the network instead of its own drive. IT teams use it to install Windows on many PCs at once.",
  "questions": [
    {
      "q": "A technician must install Windows on 50 new PCs without USB drives. What should be used?",
      "answer": "PXE boot",
      "wrong": [
        "Safe Mode",
        "Remote Assistance",
        "A recovery partition"
      ],
      "why": "Each PC boots from the network and downloads the installer image."
    },
    {
      "q": "Which services does a PXE client need on the network?",
      "answer": "DHCP and TFTP",
      "wrong": [
        "SMTP and IMAP",
        "SNMP and NTP",
        "RDP and VNC"
      ],
      "why": "DHCP gives an address and the server's location. TFTP sends the boot file."
    },
    {
      "q": "A PC skips network boot and starts from its own drive. What should be changed?",
      "answer": "The boot order in the firmware",
      "wrong": [
        "The screen resolution",
        "The user password",
        "The DNS suffix"
      ],
      "why": "Turn on network boot and move it to the top of the list."
    }
  ]
},
{
  "acronym": "QoS",
  "name": "Quality of Service",
  "description": "A network setting that gives important traffic priority. For example, it keeps calls and video clear while others are downloading.",
  "questions": [
    {
      "q": "VoIP calls become choppy whenever large files are downloaded. What should be configured?",
      "answer": "QoS",
      "wrong": [
        "MAC filtering",
        "Port forwarding",
        "DHCP reservations"
      ],
      "why": "Voice traffic can then go ahead of downloads."
    },
    {
      "q": "Which traffic should normally get the highest QoS priority?",
      "answer": "Voice calls",
      "wrong": [
        "Software updates",
        "Email",
        "Backups"
      ],
      "why": "Calls can't tolerate delay. The others can wait."
    },
    {
      "q": "A gamer in a busy house suffers lag. Which router feature may help?",
      "answer": "QoS",
      "wrong": [
        "UPnP",
        "A hidden SSID",
        "WEP"
      ],
      "why": "It prioritizes the game's traffic over streaming and downloads."
    }
  ]
},
{
  "acronym": "RADIUS",
  "name": "Remote Authentication Dial-in User Service",
  "description": "A central server that checks logins for Wi-Fi, VPN, and network devices. Everyone signs in with their own account instead of a shared password.",
  "note": "CompTIA's list prints \"...User Server\". The standard name ends in Service.",
  "questions": [
    {
      "q": "Which Wi-Fi security mode uses a RADIUS server?",
      "answer": "WPA3-Enterprise",
      "wrong": [
        "WPA2-Personal",
        "WEP",
        "Open"
      ],
      "why": "Enterprise mode checks each user. Personal mode uses one shared password."
    },
    {
      "q": "Which ports does RADIUS use for authentication and accounting?",
      "answer": "UDP 1812 and 1813",
      "wrong": [
        "TCP 49 and 50",
        "TCP 80 and 443",
        "UDP 67 and 68"
      ],
      "why": "1812 is for authentication and 1813 for accounting. TACACS+ uses TCP 49."
    },
    {
      "q": "What is a benefit of RADIUS over a shared Wi-Fi password when an employee leaves?",
      "answer": "Only that person's account must be disabled",
      "wrong": [
        "Everyone gets a new laptop",
        "The SSID changes itself",
        "Access points must be replaced"
      ],
      "why": "With a shared password, everyone would need the new one."
    }
  ]
},
{
  "acronym": "RAID",
  "name": "Redundant Array of Independent Disks",
  "description": "Combines several drives to work as one, for more speed, more safety, or both. It can keep running when a drive fails, but it isn't a backup.",
  "questions": [
    {
      "q": "Which RAID level offers speed but no protection against drive failure?",
      "answer": "RAID 0",
      "wrong": [
        "RAID 1",
        "RAID 5",
        "RAID 10"
      ],
      "why": "RAID 0 stripes data with no redundancy. One failure loses everything."
    },
    {
      "q": "Four 2 TB drives are set up as RAID 5. How much space is usable?",
      "answer": "6 TB",
      "wrong": [
        "8 TB",
        "4 TB",
        "2 TB"
      ],
      "why": "One drive's worth of space is used for parity: (4 - 1) x 2 TB = 6 TB."
    },
    {
      "q": "Which RAID level survives any two drives failing at once?",
      "answer": "RAID 6",
      "wrong": [
        "RAID 5",
        "RAID 0",
        "RAID 1 with two drives"
      ],
      "why": "RAID 6 has double parity and needs at least four drives."
    }
  ]
},
{
  "acronym": "RAM",
  "name": "Random-access Memory",
  "description": "A computer's short-term workspace. It holds the apps and files you have open, and it is cleared when the power goes off.",
  "questions": [
    {
      "q": "A PC slows down with many browser tabs open, and disk activity is constant. What upgrade helps most?",
      "answer": "More RAM",
      "wrong": [
        "A faster NIC",
        "A larger monitor",
        "A bigger PSU"
      ],
      "why": "With too little RAM, Windows swaps data to the much slower disk."
    },
    {
      "q": "Random crashes suggest faulty memory. Which Windows tool should be run?",
      "answer": "Windows Memory Diagnostic",
      "wrong": [
        "Disk Management",
        "Task Scheduler",
        "Resource Monitor"
      ],
      "why": "It restarts the PC and tests the RAM for errors."
    },
    {
      "q": "What happens to unsaved data in RAM when power is lost?",
      "answer": "It is lost",
      "wrong": [
        "It is saved to the CPU",
        "It is emailed",
        "It moves to the BIOS"
      ],
      "why": "RAM is volatile, so it needs power to hold data."
    }
  ]
},
{
  "acronym": "RDP",
  "name": "Remote Desktop Protocol",
  "description": "Microsoft's tool for seeing and controlling a Windows PC from another computer. You work as if you were sitting in front of it.",
  "questions": [
    {
      "q": "Which port does RDP use?",
      "answer": "3389",
      "wrong": [
        "22",
        "5900",
        "443"
      ],
      "why": "RDP uses 3389. VNC uses 5900 and SSH uses 22."
    },
    {
      "q": "What is the safest way to let staff use RDP from home?",
      "answer": "Connect through a VPN first",
      "wrong": [
        "Open port 3389 to the internet",
        "Share one account",
        "Turn off the firewall"
      ],
      "why": "Exposed RDP is a common target for ransomware attackers."
    },
    {
      "q": "A user can't connect to a home PC running Windows Home by RDP. Why?",
      "answer": "Windows Home can't host RDP sessions",
      "wrong": [
        "RDP needs fiber internet",
        "The monitor is off",
        "RDP works only on Macs"
      ],
      "why": "Home can connect out to others, but hosting needs Pro or higher."
    }
  ]
},
{
  "acronym": "ReFS",
  "name": "Resilient File System",
  "description": "A Microsoft file system for servers that hold a lot of data. It finds and repairs damaged data automatically.",
  "questions": [
    {
      "q": "Which file system did Microsoft design to resist data corruption on large storage servers?",
      "answer": "ReFS",
      "wrong": [
        "FAT32",
        "ext4",
        "HFS+"
      ],
      "why": "ReFS uses checksums to find and repair corruption."
    },
    {
      "q": "What does ReFS use to detect corrupted data?",
      "answer": "Checksums",
      "wrong": [
        "Thumbnails",
        "Drive letters",
        "File names"
      ],
      "why": "With Storage Spaces, it can repair bad data from a good copy."
    },
    {
      "q": "Which is the best use for ReFS?",
      "answer": "A large virtual machine storage server",
      "wrong": [
        "A small USB stick",
        "A digital camera card",
        "A Mac startup disk"
      ],
      "why": "It is aimed at big server workloads, not removable media."
    }
  ]
},
{
  "acronym": "RFID",
  "name": "Radio-frequency Identification",
  "description": "Uses radio waves to read small tags without touching them. It is used in door badges, store tags, and stock tracking.",
  "questions": [
    {
      "q": "A warehouse wants to track items without scanning each barcode by hand. Which technology fits?",
      "answer": "RFID",
      "wrong": [
        "IR",
        "VGA",
        "DSL"
      ],
      "why": "RFID tags can be read at a distance, with no line of sight, and many at a time."
    },
    {
      "q": "An attacker secretly copies an employee's door badge while standing nearby. What is this called?",
      "answer": "RFID cloning",
      "wrong": [
        "Phishing",
        "Dumpster diving",
        "Vishing"
      ],
      "why": "Shielded badge holders and encrypted badges reduce the risk."
    },
    {
      "q": "Where does a passive RFID tag get its power?",
      "answer": "From the reader's radio signal",
      "wrong": [
        "From a coin battery",
        "From USB",
        "From sunlight"
      ],
      "why": "Active tags have a battery. Passive tags don't."
    }
  ]
},
{
  "acronym": "RGB",
  "name": "Red-Green-Blue",
  "description": "The three colors of light that screens mix to make every other color. It also describes the colorful lighting in gaming PCs.",
  "questions": [
    {
      "q": "A VGA monitor shows everything with a pink tint. What is the most likely cause?",
      "answer": "A loose cable or bent pin",
      "wrong": [
        "Low toner",
        "A bad SSD",
        "Wrong DNS settings"
      ],
      "why": "Losing one color channel, such as green, shifts the whole picture."
    },
    {
      "q": "Which color model do printers use instead of RGB?",
      "answer": "CMYK",
      "wrong": [
        "HDR",
        "LED",
        "HSV"
      ],
      "why": "Printers use cyan, magenta, yellow, and black ink."
    },
    {
      "q": "Prints look different from the colors on screen. What should be done?",
      "answer": "Calibrate the monitor and use color profiles",
      "wrong": [
        "Raise the RAM speed",
        "Switch to FAT32",
        "Replace the PSU"
      ],
      "why": "Screens use RGB light and printers use CMYK ink, so colors must be matched."
    }
  ]
},
{
  "acronym": "RISC",
  "name": "Reduced Instruction Set Computer",
  "description": "A processor design that uses a small set of simple, fast instructions. It saves power, so phones use it through ARM chips.",
  "questions": [
    {
      "q": "Which processor family is based on RISC?",
      "answer": "ARM",
      "wrong": [
        "Intel Core",
        "AMD Ryzen",
        "Intel Xeon"
      ],
      "why": "The others use x86/x64, which is a CISC design."
    },
    {
      "q": "What is the main benefit of RISC designs in mobile devices?",
      "answer": "Better power efficiency",
      "wrong": [
        "More cooling fans",
        "Larger case sizes",
        "Native x86 support"
      ],
      "why": "Simple instructions help to save battery."
    },
    {
      "q": "What is the contrasting design, with a larger set of complex instructions?",
      "answer": "CISC",
      "wrong": [
        "RAID",
        "SCSI",
        "DIMM"
      ],
      "why": "CISC stands for Complex Instruction Set Computer."
    }
  ]
},
{
  "acronym": "RJ11",
  "name": "Registered Jack Function 11",
  "description": "The small plug used for telephone lines and DSL internet. It looks like a network plug but is narrower.",
  "questions": [
    {
      "q": "Which connector plugs a telephone into a wall jack?",
      "answer": "RJ11",
      "wrong": [
        "RJ45",
        "F-type",
        "LC"
      ],
      "why": "RJ11 is the telephone standard."
    },
    {
      "q": "How does RJ11 differ from RJ45?",
      "answer": "It is narrower with fewer contacts",
      "wrong": [
        "It is wider with more contacts",
        "It is for fiber",
        "It has a screw lock"
      ],
      "why": "RJ11 has 6 positions with 2 or 4 wires. RJ45 has 8 positions and 8 wires."
    },
    {
      "q": "A user plugged an RJ11 cable into a PC's Ethernet port and has no network. What should be done?",
      "answer": "Use a cable with RJ45 ends",
      "wrong": [
        "Update the NIC driver",
        "Change the IP address",
        "Restart the DNS server"
      ],
      "why": "An RJ11 plug fits loosely in an RJ45 jack but doesn't make an Ethernet link."
    }
  ]
},
{
  "acronym": "RJ45",
  "name": "Registered Jack Function 45",
  "description": "The clip-in plug on the end of Ethernet network cables. It has eight wires inside, arranged in a set color order.",
  "questions": [
    {
      "q": "Which tool attaches an RJ45 connector to a cable?",
      "answer": "Crimper",
      "wrong": [
        "Punchdown tool",
        "Tone generator",
        "Multimeter"
      ],
      "why": "A punchdown tool is for patch panels and wall jacks."
    },
    {
      "q": "Which wire is in pin 1 of an RJ45 plug wired to T568B?",
      "answer": "White/orange",
      "wrong": [
        "White/green",
        "Blue",
        "Brown"
      ],
      "why": "T568B starts with orange. T568A starts with green."
    },
    {
      "q": "One end of a cable is T568A and the other is T568B. What has been made?",
      "answer": "A crossover cable",
      "wrong": [
        "A straight-through cable",
        "A console cable",
        "A loopback plug"
      ],
      "why": "It swaps transmit and receive. Most modern ports adjust automatically with auto-MDIX."
    }
  ]
},
{
  "acronym": "RMM",
  "name": "Remote Monitoring and Management",
  "description": "Software that IT providers use to watch and fix many customers' computers from afar. It can send alerts, install updates, and run scripts.",
  "questions": [
    {
      "q": "A managed service provider looks after PCs at 30 companies. Which tool lets it patch them all from one place?",
      "answer": "RMM",
      "wrong": [
        "KVM",
        "PXE",
        "OEM"
      ],
      "why": "RMM agents report back to a central console."
    },
    {
      "q": "Why are RMM tools a target for attackers?",
      "answer": "They give wide access to many systems",
      "wrong": [
        "They use no internet",
        "They hold no permissions",
        "They run only on printers"
      ],
      "why": "One stolen RMM login can reach every managed device, so protect it with MFA."
    },
    {
      "q": "What must be on each PC for RMM to manage it?",
      "answer": "An agent",
      "wrong": [
        "A second NIC",
        "A printer",
        "A TV tuner"
      ],
      "why": "The agent sends status and carries out commands."
    }
  ]
},
{
  "acronym": "RPM",
  "name": "Revolutions Per Minute",
  "description": "How fast something spins, such as a hard drive or fan. A higher number usually means a faster hard drive.",
  "note": "In Linux, RPM also means RPM Package Manager, which installs software on systems like Red Hat.",
  "questions": [
    {
      "q": "Which are common desktop hard drive speeds?",
      "answer": "5,400 and 7,200 RPM",
      "wrong": [
        "1,000 and 2,000 RPM",
        "50,000 and 72,000 RPM",
        "540 and 720 RPM"
      ],
      "why": "Enterprise drives may run at 10,000 or 15,000 RPM."
    },
    {
      "q": "What does a higher RPM do for a hard drive?",
      "answer": "Reduces latency",
      "wrong": [
        "Increases capacity",
        "Lowers noise",
        "Lowers heat"
      ],
      "why": "Data reaches the head sooner, but with more noise and heat."
    },
    {
      "q": "Which drive has no RPM rating?",
      "answer": "An SSD",
      "wrong": [
        "A laptop HDD",
        "A SAS HDD",
        "An external desktop HDD"
      ],
      "why": "SSDs have no moving parts."
    }
  ]
},
{
  "acronym": "RSR",
  "name": "Rapid Security Response",
  "description": "Apple's small, quick security updates for iPhones, iPads, and Macs. They fix urgent problems without waiting for a full update.",
  "questions": [
    {
      "q": "Which company uses Rapid Security Responses?",
      "answer": "Apple",
      "wrong": [
        "Microsoft",
        "Google",
        "Cisco"
      ],
      "why": "They were introduced with iOS 16 and macOS Ventura."
    },
    {
      "q": "How does an RSR differ from a normal iOS update?",
      "answer": "It is small and has only security fixes",
      "wrong": [
        "It adds many new features",
        "It erases the device",
        "It replaces the hardware"
      ],
      "why": "This lets urgent fixes reach users quickly."
    },
    {
      "q": "A flaw in Safari is being actively exploited. What should users with an available RSR do?",
      "answer": "Install it right away",
      "wrong": [
        "Wait for next year's update",
        "Disable updates",
        "Jailbreak the phone"
      ],
      "why": "These updates fix flaws that attackers may already be using."
    }
  ]
},
{
  "acronym": "SaaS",
  "name": "Software as a Service",
  "description": "Software you use over the internet, usually by subscription. There is nothing to maintain, because the provider runs it all.",
  "questions": [
    {
      "q": "A company uses Microsoft 365 email in a browser. Which cloud model is this?",
      "answer": "SaaS",
      "wrong": [
        "IaaS",
        "PaaS",
        "Private cloud"
      ],
      "why": "The provider runs the whole application."
    },
    {
      "q": "In SaaS, what is still the customer's responsibility?",
      "answer": "User accounts and data",
      "wrong": [
        "Patching servers",
        "Replacing hard drives",
        "Data center security"
      ],
      "why": "The customer controls who has access and what data is stored."
    },
    {
      "q": "What is a drawback of relying on SaaS?",
      "answer": "It usually needs an internet connection",
      "wrong": [
        "You must buy servers",
        "You must patch the software",
        "It works on one PC only"
      ],
      "why": "An outage at the provider or ISP can stop work."
    }
  ]
},
{
  "acronym": "SAML",
  "name": "Security Assertion Markup Language",
  "description": "A standard that lets one login work across many websites. Your company confirms who you are, and the other site trusts it.",
  "note": "CompTIA's list prints \"Security Assertions Markup Language\". The standard name uses the singular, Assertion.",
  "questions": [
    {
      "q": "Staff sign in once with a company account and can then open several outside web apps. Which standard makes this possible?",
      "answer": "SAML",
      "wrong": [
        "SNMP",
        "SMB",
        "SMTP"
      ],
      "why": "SAML passes proof of sign-in from the identity provider to each app."
    },
    {
      "q": "Which format do SAML messages use?",
      "answer": "XML",
      "wrong": [
        "CSV",
        "PDF",
        "MP3"
      ],
      "why": "Markup Language in the name refers to XML."
    },
    {
      "q": "In SAML, what is the system that checks the user's credentials called?",
      "answer": "Identity provider",
      "wrong": [
        "Service provider",
        "Default gateway",
        "Domain registrar"
      ],
      "why": "The service provider is the app that the user wants to use."
    }
  ]
},
{
  "acronym": "SAN",
  "name": "Storage Area Network",
  "description": "A separate, very fast network just for storage. Servers use its drives as if they were installed inside.",
  "questions": [
    {
      "q": "How does a SAN present storage to a server?",
      "answer": "As block-level disks",
      "wrong": [
        "As a shared web folder",
        "As email attachments",
        "As a printer queue"
      ],
      "why": "The server sees raw disks. Network-attached storage offers files instead."
    },
    {
      "q": "Which technology is commonly used to build a SAN?",
      "answer": "Fibre Channel",
      "wrong": [
        "Bluetooth",
        "DSL",
        "HDMI"
      ],
      "why": "iSCSI over Ethernet is another common choice."
    },
    {
      "q": "Which business would most likely need a SAN?",
      "answer": "A data center running many virtual machines",
      "wrong": [
        "A home with two laptops",
        "A small coffee shop",
        "A freelance writer"
      ],
      "why": "SANs are powerful but expensive and complex."
    }
  ]
},
{
  "acronym": "SAS",
  "name": "Serial Attached SCSI [Small Computer System Interface]",
  "description": "A fast, reliable way to connect hard drives in servers. It is built for heavy use around the clock.",
  "questions": [
    {
      "q": "Where are SAS drives normally found?",
      "answer": "Enterprise servers",
      "wrong": [
        "Smartphones",
        "Budget laptops",
        "Game controllers"
      ],
      "why": "They are designed for constant, heavy workloads."
    },
    {
      "q": "A SATA drive is connected to a SAS controller. What will happen?",
      "answer": "It will normally work",
      "wrong": [
        "It will not fit",
        "It will be damaged",
        "It will run at SAS speed"
      ],
      "why": "SAS controllers accept SATA drives. SATA controllers don't accept SAS drives."
    },
    {
      "q": "What spindle speeds are typical of performance SAS hard drives?",
      "answer": "10,000 and 15,000 RPM",
      "wrong": [
        "5,400 RPM only",
        "3,600 RPM",
        "72,000 RPM"
      ],
      "why": "These are faster than the usual 7,200 RPM of desktop drives."
    }
  ]
},
{
  "acronym": "SATA",
  "name": "Serial Advanced Technology Attachment",
  "description": "The common cable and connector for linking hard drives and SSDs to a motherboard. It is slower than NVMe but still widely used.",
  "questions": [
    {
      "q": "What is the maximum speed of SATA III?",
      "answer": "6 Gbps",
      "wrong": [
        "3 Gbps",
        "12 Gbps",
        "1.5 Gbps"
      ],
      "why": "SATA I is 1.5, SATA II is 3, and SATA III is 6 Gbps."
    },
    {
      "q": "How many pins are on SATA data and power connectors?",
      "answer": "7 data, 15 power",
      "wrong": [
        "15 data, 7 power",
        "24 data, 8 power",
        "4 data, 4 power"
      ],
      "why": "The narrow connector carries data. The wider one carries power."
    },
    {
      "q": "A new SATA SSD isn't seen in the BIOS. What should be checked first?",
      "answer": "Its data and power cables",
      "wrong": [
        "Its drive letter",
        "Its file system",
        "Its folder permissions"
      ],
      "why": "The BIOS detects drives before formatting matters, so check the connections."
    }
  ]
},
{
  "acronym": "SC",
  "name": "Subscriber Connector",
  "description": "A square fiber-optic connector that pushes in and pulls out. It is larger than the LC type.",
  "questions": [
    {
      "q": "Which fiber connector is square and uses a push-pull design?",
      "answer": "SC",
      "wrong": [
        "ST",
        "LC",
        "BNC"
      ],
      "why": "ST is round and twists. LC is small with a latch."
    },
    {
      "q": "A switch has LC ports and the patch panel has SC ports. What is needed?",
      "answer": "An LC-to-SC patch cable",
      "wrong": [
        "An RJ45 coupler",
        "A BNC adapter",
        "A crossover cable"
      ],
      "why": "Fiber patch cables come with different connectors at each end."
    },
    {
      "q": "What should be done to a fiber connector before it is plugged in?",
      "answer": "Clean the tip",
      "wrong": [
        "Wet the tip",
        "Scratch the tip",
        "Touch the tip to test it"
      ],
      "why": "Tiny dust particles can block the light."
    }
  ]
},
{
  "acronym": "SCADA",
  "name": "Supervisory Control and Data Acquisition",
  "description": "Computer systems that monitor and control big industrial equipment, such as power plants, water systems, and factories.",
  "questions": [
    {
      "q": "A water treatment plant controls its pumps from a central computer. Which type of system is this?",
      "answer": "SCADA",
      "wrong": [
        "MDM",
        "VDI",
        "SOHO"
      ],
      "why": "SCADA collects data from and controls industrial equipment."
    },
    {
      "q": "What is the best way to protect a SCADA system?",
      "answer": "Keep it separate from the business network and internet",
      "wrong": [
        "Give it a public IP",
        "Allow all remote logins",
        "Use default passwords"
      ],
      "why": "Many of these systems are old and hard to patch, so isolation is important."
    },
    {
      "q": "Why are SCADA systems often left unpatched?",
      "answer": "Downtime could stop vital services",
      "wrong": [
        "They can't be attacked",
        "They have no software",
        "They have no users"
      ],
      "why": "Updates must be carefully tested and scheduled."
    }
  ]
},
{
  "acronym": "SCSI",
  "name": "Small Computer System Interface",
  "description": "An older way to connect several drives and devices to one computer, mostly in servers. SAS is its modern version.",
  "questions": [
    {
      "q": "What must be placed at both ends of a parallel SCSI chain?",
      "answer": "Terminators",
      "wrong": [
        "Routers",
        "Batteries",
        "Filters"
      ],
      "why": "Termination stops signals from reflecting back along the cable."
    },
    {
      "q": "Two devices on a SCSI chain don't work properly. What is a common cause?",
      "answer": "Duplicate SCSI IDs",
      "wrong": [
        "Duplicate drive letters",
        "A weak Wi-Fi signal",
        "A wrong SSID"
      ],
      "why": "Every device on the chain needs a unique ID."
    },
    {
      "q": "Which modern technology replaced parallel SCSI?",
      "answer": "SAS",
      "wrong": [
        "VGA",
        "IDE",
        "PCI"
      ],
      "why": "SAS uses the SCSI command set over serial connections."
    }
  ]
},
{
  "acronym": "SD",
  "name": "Secure Digital",
  "description": "A small, removable memory card used in cameras, phones, and game consoles. microSD is the tiny version.",
  "questions": [
    {
      "q": "A camera says an SD card is locked. What should be checked?",
      "answer": "The switch on the side of the card",
      "wrong": [
        "The camera's IP address",
        "The PC's BIOS",
        "The card's color"
      ],
      "why": "Full-size SD cards have a write-protect slider."
    },
    {
      "q": "A camera accepts SDHC but not SDXC. What is the largest card it is designed for?",
      "answer": "32 GB",
      "wrong": [
        "64 GB",
        "128 GB",
        "2 GB"
      ],
      "why": "SDHC covers over 2 GB to 32 GB. SDXC covers over 32 GB to 2 TB."
    },
    {
      "q": "A user wants to read a microSD card in a full-size SD slot. What is needed?",
      "answer": "An SD adapter sleeve",
      "wrong": [
        "A SATA cable",
        "A USB printer cable",
        "A new laptop"
      ],
      "why": "The passive adapter gives the card the larger shape."
    }
  ]
},
{
  "acronym": "SDS",
  "name": "Safety Data Sheet",
  "description": "A document that explains the dangers of a chemical and how to handle, clean up, and dispose of it. In IT, it covers things like toner and batteries.",
  "questions": [
    {
      "q": "A toner cartridge spills. Which document explains how to clean it up safely?",
      "answer": "SDS",
      "wrong": [
        "SLA",
        "AUP",
        "EULA"
      ],
      "why": "It lists hazards, protective gear, cleanup, and first aid."
    },
    {
      "q": "A technician needs to know how to dispose of a cleaning chemical. What should be checked?",
      "answer": "The SDS and local regulations",
      "wrong": [
        "The CMDB",
        "The user manual of the PC",
        "The network diagram"
      ],
      "why": "Local laws may add rules beyond those on the SDS."
    },
    {
      "q": "What should be used to clean up spilled toner?",
      "answer": "A toner-safe (HEPA) vacuum",
      "wrong": [
        "A household vacuum",
        "Hot water",
        "Compressed air"
      ],
      "why": "Fine toner passes through normal vacuum filters and can be blown into the air."
    }
  ]
},
{
  "acronym": "SFTP",
  "name": "Secure File Transfer Protocol",
  "description": "A safe way to send files over a network. It encrypts both your login and the files.",
  "questions": [
    {
      "q": "Which port does SFTP use?",
      "answer": "22",
      "wrong": [
        "21",
        "69",
        "443"
      ],
      "why": "SFTP runs over SSH, so it uses TCP 22."
    },
    {
      "q": "What does SFTP provide that FTP doesn't?",
      "answer": "Encryption",
      "wrong": [
        "File uploads",
        "User names",
        "Folders"
      ],
      "why": "FTP sends everything in clear text."
    },
    {
      "q": "A firewall already allows SSH to a server. What else must be opened for SFTP?",
      "answer": "Nothing",
      "wrong": [
        "Ports 20 and 21",
        "Port 80",
        "Port 3389"
      ],
      "why": "SFTP uses the same port as SSH."
    }
  ]
},
{
  "acronym": "SIM",
  "name": "Subscriber Identity Module",
  "description": "The small card that links a phone to your mobile plan and number. Without a SIM or eSIM, a phone can't use the cellular network, except for emergency calls in many places.",
  "questions": [
    {
      "q": "A phone shows \"No SIM\" after being dropped. What should be tried first?",
      "answer": "Reseat the SIM card",
      "wrong": [
        "Replace the battery",
        "Factory reset the phone",
        "Change the Wi-Fi password"
      ],
      "why": "The card or tray may have shifted."
    },
    {
      "q": "A user's phone suddenly loses service, and then their bank password is changed. What probably happened?",
      "answer": "SIM swapping",
      "wrong": [
        "Overheating",
        "A failed update",
        "Burn-in"
      ],
      "why": "The attacker moved the number to a new SIM to receive text codes."
    },
    {
      "q": "A user puts a SIM from a different carrier into a phone, and it is rejected. What is the most likely reason?",
      "answer": "The phone is carrier locked",
      "wrong": [
        "The screen is cracked",
        "The storage is full",
        "NFC is off"
      ],
      "why": "The original carrier must unlock the phone."
    }
  ]
},
{
  "acronym": "SLA",
  "name": "Service-level Agreement",
  "description": "A contract that says what level of service a provider must deliver. It covers things like uptime and how quickly problems are fixed.",
  "questions": [
    {
      "q": "A cloud provider promises 99.9% uptime. Where is this stated?",
      "answer": "SLA",
      "wrong": [
        "NDA",
        "AUP",
        "SDS"
      ],
      "why": "An SLA defines measurable service targets and any penalties."
    },
    {
      "q": "A help desk must reply to critical tickets within one hour. What sets this requirement?",
      "answer": "SLA",
      "wrong": [
        "EULA",
        "MNDA",
        "CMDB"
      ],
      "why": "Response and resolution times are common SLA terms."
    },
    {
      "q": "A provider misses the uptime target in its SLA. What does the customer typically receive?",
      "answer": "Service credits",
      "wrong": [
        "A new laptop",
        "A longer password",
        "Ownership of the servers"
      ],
      "why": "Credits or refunds are the usual remedy."
    }
  ]
},
{
  "acronym": "S.M.A.R.T",
  "name": "Self-monitoring Analysis and Reporting Technology",
  "description": "A feature in hard drives and SSDs that watches their own health. It can warn you before the drive fails.",
  "questions": [
    {
      "q": "A PC shows a S.M.A.R.T. warning at startup. What should be done first?",
      "answer": "Back up the data",
      "wrong": [
        "Defragment the drive",
        "Ignore it",
        "Reinstall the OS"
      ],
      "why": "The drive may fail at any time, so save the data and then replace it."
    },
    {
      "q": "Which of these would S.M.A.R.T. report?",
      "answer": "Reallocated sectors",
      "wrong": [
        "A weak Wi-Fi signal",
        "A forgotten password",
        "A low ink level"
      ],
      "why": "A growing number of reallocated sectors means the drive is wearing out."
    },
    {
      "q": "A drive passes its S.M.A.R.T. check. What does this mean?",
      "answer": "It could still fail without warning",
      "wrong": [
        "It can never fail",
        "It doesn't need backups",
        "It is encrypted"
      ],
      "why": "S.M.A.R.T. can't predict every failure."
    }
  ]
},
{
  "acronym": "SMB",
  "name": "Server Message Block",
  "description": "The main way Windows computers share files and printers over a network. Macs and Linux can use it too.",
  "questions": [
    {
      "q": "Which port must be open for Windows file sharing?",
      "answer": "445",
      "wrong": [
        "22",
        "143",
        "53"
      ],
      "why": "Modern SMB uses TCP 445."
    },
    {
      "q": "Which software lets a Linux server share files with Windows PCs using SMB?",
      "answer": "Samba",
      "wrong": [
        "Apache",
        "Postfix",
        "Docker"
      ],
      "why": "Samba is the open-source version of SMB."
    },
    {
      "q": "Which path format opens an SMB share in Windows?",
      "answer": "\\\\server\\share",
      "wrong": [
        "http://server/share",
        "C:\\server\\share",
        "ftp://server"
      ],
      "why": "This is called a UNC path."
    }
  ]
},
{
  "acronym": "SMS",
  "name": "Short Message Service",
  "description": "Ordinary text messages between phones, up to 160 characters each. Some sites also use them to send login codes.",
  "questions": [
    {
      "q": "A user gets a text saying a package is delayed, with a suspicious link. What is this?",
      "answer": "Smishing",
      "wrong": [
        "Vishing",
        "Whaling",
        "Tailgating"
      ],
      "why": "Smishing is phishing by SMS. Vishing is by voice."
    },
    {
      "q": "What is the standard maximum length of one SMS message?",
      "answer": "160 characters",
      "wrong": [
        "140 words",
        "1,000 characters",
        "40 characters"
      ],
      "why": "Longer texts are split and rejoined."
    },
    {
      "q": "Which is needed to send a photo by text instead of plain SMS?",
      "answer": "MMS",
      "wrong": [
        "SMTP",
        "SNMP",
        "SSH"
      ],
      "why": "MMS (Multimedia Messaging Service) carries pictures, audio, and video."
    }
  ]
},
{
  "acronym": "SMTP",
  "name": "Simple Mail Transfer Protocol",
  "description": "The protocol that sends email from you to a mail server, and between servers. It sends mail but doesn't collect it.",
  "questions": [
    {
      "q": "A user can receive email but can't send it. Which protocol's settings should be checked?",
      "answer": "SMTP",
      "wrong": [
        "IMAP",
        "POP3",
        "LDAP"
      ],
      "why": "SMTP sends. IMAP and POP3 receive."
    },
    {
      "q": "Which port is recommended for an email app to submit mail securely?",
      "answer": "587",
      "wrong": [
        "25",
        "110",
        "143"
      ],
      "why": "Port 25 is used between servers, and ISPs often block it for home users."
    },
    {
      "q": "Why do many ISPs block outgoing port 25 for home customers?",
      "answer": "To reduce spam from infected PCs",
      "wrong": [
        "To speed up web pages",
        "To save IP addresses",
        "To block video calls"
      ],
      "why": "Malware often sends spam directly on port 25."
    }
  ]
},
{
  "acronym": "SNMP",
  "name": "Simple Network Management Protocol",
  "description": "Lets administrators watch and manage network devices from one place. It can report things like traffic, errors, or low printer toner.",
  "questions": [
    {
      "q": "An administrator wants one console to show the status of all switches and routers. Which protocol is used?",
      "answer": "SNMP",
      "wrong": [
        "SMTP",
        "SFTP",
        "SAML"
      ],
      "why": "Devices report to a central management system."
    },
    {
      "q": "Which ports does SNMP use?",
      "answer": "UDP 161 and 162",
      "wrong": [
        "TCP 20 and 21",
        "UDP 67 and 68",
        "TCP 137 and 139"
      ],
      "why": "161 is for queries and 162 is for traps (alerts)."
    },
    {
      "q": "Which SNMP version adds encryption and user authentication?",
      "answer": "SNMPv3",
      "wrong": [
        "SNMPv1",
        "SNMPv2c",
        "None of them"
      ],
      "why": "v1 and v2c send their community strings in clear text."
    }
  ]
},
{
  "acronym": "SODIMM",
  "name": "Small Outline Dual In-line Memory Module",
  "description": "The shorter memory stick used in laptops and small PCs. It is about half the length of a desktop one.",
  "questions": [
    {
      "q": "A technician is upgrading a laptop's memory. Which module is most likely needed?",
      "answer": "SODIMM",
      "wrong": [
        "DIMM",
        "mSATA",
        "PCIe x1"
      ],
      "why": "Laptops use the shorter module."
    },
    {
      "q": "How many pins does a DDR4 SODIMM have?",
      "answer": "260",
      "wrong": [
        "288",
        "204",
        "240"
      ],
      "why": "DDR3 SODIMMs have 204, DDR5 have 262, and desktop DDR4 DIMMs have 288."
    },
    {
      "q": "A thin laptop has no SODIMM slots. What does this mean?",
      "answer": "The RAM is soldered and can't be upgraded",
      "wrong": [
        "It has no RAM",
        "It uses desktop DIMMs",
        "It uses the SSD only"
      ],
      "why": "Check this before buying, because the memory must be chosen up front."
    }
  ]
},
{
  "acronym": "SOHO",
  "name": "Small Office/Home Office",
  "description": "A small network for a home or a business with just a few people. It often uses one box as router, switch, firewall, and Wi-Fi.",
  "questions": [
    {
      "q": "What should be changed first on a new SOHO router?",
      "answer": "The default administrator password",
      "wrong": [
        "The case color",
        "The LAN cable length",
        "The time zone only"
      ],
      "why": "Default passwords are published online."
    },
    {
      "q": "What should be updated on a SOHO router to fix security flaws?",
      "answer": "Firmware",
      "wrong": [
        "Toner",
        "Wallpaper",
        "Drive letters"
      ],
      "why": "Firmware updates patch known vulnerabilities."
    },
    {
      "q": "A SOHO owner wants visitors to have internet access but not reach office files. What should be enabled?",
      "answer": "A guest network",
      "wrong": [
        "UPnP",
        "WEP",
        "Port forwarding"
      ],
      "why": "Guest Wi-Fi is kept separate from the main network."
    }
  ]
},
{
  "acronym": "SOP",
  "name": "Standard Operating Procedure",
  "description": "Written step-by-step instructions for doing a task the same way every time. An example is how to set up a new employee's computer.",
  "questions": [
    {
      "q": "Technicians set up new laptops in different ways, causing errors. What would help most?",
      "answer": "An SOP",
      "wrong": [
        "An NDA",
        "A faster CPU",
        "A second SSID"
      ],
      "why": "Clear, shared steps give consistent results."
    },
    {
      "q": "Which is the best example of an SOP?",
      "answer": "Steps for onboarding a new user",
      "wrong": [
        "A list of company holidays",
        "A software license",
        "A sales forecast"
      ],
      "why": "It describes how to carry out a routine task."
    },
    {
      "q": "A technician finds that an SOP step no longer matches the current software. What should be done?",
      "answer": "Report it so the SOP can be updated",
      "wrong": [
        "Skip SOPs from now on",
        "Keep it a secret",
        "Delete the document"
      ],
      "why": "Procedures must be kept current to be useful."
    }
  ]
},
{
  "acronym": "SPF",
  "name": "Sender Policy Framework",
  "description": "A DNS record that lists which servers may send email for a domain. It helps to stop others from faking your address.",
  "questions": [
    {
      "q": "What does an SPF record contain?",
      "answer": "Servers allowed to send mail for the domain",
      "wrong": [
        "The domain's encryption keys",
        "Users' passwords",
        "A spam word list"
      ],
      "why": "Receivers check whether the sending server is on the list."
    },
    {
      "q": "Which DNS record type is used for SPF?",
      "answer": "TXT",
      "wrong": [
        "MX",
        "CNAME",
        "AAAA"
      ],
      "why": "It is a TXT record that starts with v=spf1."
    },
    {
      "q": "A company's newsletter service sends mail that keeps landing in spam. What should be checked?",
      "answer": "Whether the service is included in the SPF record",
      "wrong": [
        "The office Wi-Fi channel",
        "The printer queue",
        "The DHCP scope"
      ],
      "why": "Outside senders must be authorized in the domain's SPF record."
    }
  ]
},
{
  "acronym": "SPICE",
  "name": "Simple Protocol for Independent Computing Environments",
  "description": "An open-source way to view and control a virtual machine's desktop from another computer, with sound and USB support.",
  "note": "CompTIA's list prints \"Software Process Improvement and Capability Determination\", a separate standard (ISO/IEC 15504) for judging software development. In remote access topics, SPICE means the protocol described here.",
  "questions": [
    {
      "q": "SPICE is mainly used for what?",
      "answer": "Remote access to virtual machine desktops",
      "wrong": [
        "Encrypting drives",
        "Sending email",
        "Assigning IP addresses"
      ],
      "why": "It gives a responsive remote view of a VM."
    },
    {
      "q": "Which platform is SPICE most associated with?",
      "answer": "Linux KVM/QEMU virtual machines",
      "wrong": [
        "iPhones",
        "Windows Home PCs",
        "Smart TVs"
      ],
      "why": "It is commonly used with KVM, the Linux hypervisor."
    },
    {
      "q": "In CompTIA's printed definition, what does SPICE assess?",
      "answer": "Software development processes",
      "wrong": [
        "Network cable quality",
        "Monitor color",
        "Battery health"
      ],
      "why": "ISO/IEC 15504 rates how mature an organization's software processes are."
    }
  ]
},
{
  "acronym": "SQL",
  "name": "Structured Query Language",
  "description": "The language used to talk to databases. It can find, add, change, or delete information.",
  "questions": [
    {
      "q": "An attacker types database commands into a website's login box. What is this attack?",
      "answer": "SQL injection",
      "wrong": [
        "Cross-site scripting",
        "Phishing",
        "On-path"
      ],
      "why": "The site passes the input straight to its database."
    },
    {
      "q": "What is the best defense against SQL injection?",
      "answer": "Validating input and using parameterized queries",
      "wrong": [
        "A longer Wi-Fi password",
        "A bigger hard drive",
        "Hiding the SSID"
      ],
      "why": "Input is then treated as data and never as a command."
    },
    {
      "q": "Which SQL command reads data from a table?",
      "answer": "SELECT",
      "wrong": [
        "PRINT",
        "OPEN",
        "FETCHMAIL"
      ],
      "why": "For example: SELECT name FROM customers;"
    }
  ]
},
{
  "acronym": "SSD",
  "name": "Solid-state Drive",
  "description": "A storage drive with no moving parts. It is much faster, quieter, and tougher than a hard disk drive.",
  "questions": [
    {
      "q": "Why shouldn't an SSD be defragmented like an HDD?",
      "answer": "It adds wear and gives no speed benefit",
      "wrong": [
        "It deletes all files",
        "It overheats the CPU",
        "It changes the drive letter"
      ],
      "why": "SSDs reach any location equally fast. Windows uses TRIM on them instead."
    },
    {
      "q": "A user often drops their laptop. Why is an SSD a good choice?",
      "answer": "It has no moving parts",
      "wrong": [
        "It is waterproof",
        "It never fails",
        "It makes backups itself"
      ],
      "why": "An HDD's heads can hit its platters when dropped."
    },
    {
      "q": "What limits the lifespan of an SSD?",
      "answer": "Number of write cycles",
      "wrong": [
        "Number of reads",
        "Spindle wear",
        "Screen time"
      ],
      "why": "Flash cells wear out as they are written. Makers rate this in TBW (terabytes written)."
    }
  ]
},
{
  "acronym": "SSH",
  "name": "Secure Shell",
  "description": "A safe way to control another computer by typing commands over a network. Everything is encrypted, and it is common for Linux servers and network devices.",
  "questions": [
    {
      "q": "Which port does SSH use?",
      "answer": "22",
      "wrong": [
        "23",
        "3389",
        "443"
      ],
      "why": "Port 23 is Telnet, the insecure alternative."
    },
    {
      "q": "Which older protocol should be replaced with SSH?",
      "answer": "Telnet",
      "wrong": [
        "HTTPS",
        "SFTP",
        "DNS"
      ],
      "why": "Telnet sends everything, including passwords, in clear text."
    },
    {
      "q": "Which is a stronger way to sign in to SSH than a password?",
      "answer": "A key pair",
      "wrong": [
        "A shared account",
        "A blank password",
        "A user name only"
      ],
      "why": "The private key stays with the user and can't be easily guessed."
    }
  ]
},
{
  "acronym": "SSID",
  "name": "Service Set Identifier",
  "description": "The name of a Wi-Fi network, the one you pick from the list on your phone.",
  "questions": [
    {
      "q": "A user can't see the office Wi-Fi in the list, but others are connected. The name isn't broadcast. What should be done?",
      "answer": "Add the network manually by its SSID",
      "wrong": [
        "Replace the laptop",
        "Change the DNS server",
        "Turn on APIPA"
      ],
      "why": "Hidden networks must be typed in by hand."
    },
    {
      "q": "Does hiding the SSID secure a wireless network?",
      "answer": "No, it can be found easily with a Wi-Fi analyzer",
      "wrong": [
        "Yes, it encrypts traffic",
        "Yes, it blocks all attackers",
        "No, it turns off passwords"
      ],
      "why": "Use WPA3 or WPA2 with a strong password instead."
    },
    {
      "q": "Why should a default SSID be changed?",
      "answer": "It can reveal the router's brand or model",
      "wrong": [
        "It slows the internet",
        "It expires in 30 days",
        "It uses too much power"
      ],
      "why": "That helps attackers look up known flaws and default passwords."
    }
  ]
},
{
  "acronym": "SSO",
  "name": "Single Sign-on",
  "description": "Lets you log in once and then use many apps without signing in again. It means fewer passwords to remember.",
  "questions": [
    {
      "q": "Employees complain about having separate passwords for ten apps. What should be set up?",
      "answer": "SSO",
      "wrong": [
        "QoS",
        "RAID",
        "NAT"
      ],
      "why": "One login gives access to every connected app."
    },
    {
      "q": "What is the main risk of SSO?",
      "answer": "One stolen login can open many apps",
      "wrong": [
        "Users need more passwords",
        "Apps run more slowly",
        "It turns off encryption"
      ],
      "why": "This is why it should be paired with MFA."
    },
    {
      "q": "Which is a benefit of SSO for the help desk?",
      "answer": "Fewer password reset requests",
      "wrong": [
        "More hardware to repair",
        "Longer calls",
        "More licenses to buy"
      ],
      "why": "Users have only one password to forget."
    }
  ]
},
{
  "acronym": "ST",
  "name": "Straight Tip",
  "description": "A round fiber-optic connector that you push and twist to lock. It is found mostly in older networks.",
  "questions": [
    {
      "q": "Which fiber connector uses a bayonet-style twist lock?",
      "answer": "ST",
      "wrong": [
        "SC",
        "LC",
        "RJ45"
      ],
      "why": "It looks a little like BNC but is for fiber."
    },
    {
      "q": "Which connector is similar in locking style to ST but used on coax?",
      "answer": "BNC",
      "wrong": [
        "F-type",
        "RJ11",
        "SC"
      ],
      "why": "Both push on and twist to lock."
    },
    {
      "q": "A technician sees round, twist-lock plugs on an old fiber panel. The new switch uses LC. What is needed?",
      "answer": "ST-to-LC patch cables",
      "wrong": [
        "RJ45 couplers",
        "Coax adapters",
        "A crimper"
      ],
      "why": "Hybrid fiber patch cables join different connector types."
    }
  ]
},
{
  "acronym": "TACACS",
  "name": "Terminal Access Controller Access-control System",
  "description": "A system that checks logins for people managing network equipment such as routers and switches. The current version, TACACS+, comes from Cisco.",
  "questions": [
    {
      "q": "A company wants central login control for administrators of Cisco switches. Which protocol fits best?",
      "answer": "TACACS+",
      "wrong": [
        "SMTP",
        "DHCP",
        "POP3"
      ],
      "why": "It can control which commands each administrator may run."
    },
    {
      "q": "Which port does TACACS+ use?",
      "answer": "TCP 49",
      "wrong": [
        "UDP 1812",
        "TCP 389",
        "UDP 123"
      ],
      "why": "RADIUS uses UDP 1812 and 1813."
    },
    {
      "q": "How does TACACS+ protect traffic better than RADIUS?",
      "answer": "It encrypts the whole packet body",
      "wrong": [
        "It encrypts nothing",
        "It encrypts only the user name",
        "It uses clear-text passwords"
      ],
      "why": "Traditional RADIUS hides only the password."
    }
  ]
},
{
  "acronym": "TCP",
  "name": "Transmission Control Protocol",
  "description": "A reliable way to send data over a network. It checks that everything arrives, in order, and resends anything lost.",
  "questions": [
    {
      "q": "How does TCP start a connection?",
      "answer": "With a three-way handshake",
      "wrong": [
        "With a DNS lookup",
        "With a broadcast to all PCs",
        "With no setup"
      ],
      "why": "The steps are SYN, SYN-ACK, and ACK."
    },
    {
      "q": "Which activity needs TCP rather than UDP?",
      "answer": "Downloading a file",
      "wrong": [
        "A live voice call",
        "A DHCP request",
        "A live video call"
      ],
      "why": "Every byte of a file must arrive correctly."
    },
    {
      "q": "Which protocol uses TCP?",
      "answer": "SSH",
      "wrong": [
        "DHCP",
        "TFTP",
        "NTP"
      ],
      "why": "The other three use UDP."
    }
  ]
},
{
  "acronym": "TKIP",
  "name": "Temporal Key Integrity Protocol",
  "description": "An old Wi-Fi encryption method made as a quick fix for WEP. It is no longer safe, so use AES.",
  "questions": [
    {
      "q": "Which Wi-Fi security standard introduced TKIP?",
      "answer": "WPA",
      "wrong": [
        "WEP",
        "WPA3",
        "802.1X"
      ],
      "why": "WPA with TKIP was a stopgap until WPA2 with AES."
    },
    {
      "q": "An 802.11ac network runs at only 54 Mbps. The AP is set to WPA with TKIP. What should be done?",
      "answer": "Change it to WPA2 or WPA3 with AES",
      "wrong": [
        "Hide the SSID",
        "Lower the transmit power",
        "Change it to WEP"
      ],
      "why": "Wi-Fi standards don't allow high speeds with TKIP."
    },
    {
      "q": "Why was TKIP created?",
      "answer": "To improve WEP on existing hardware",
      "wrong": [
        "To replace AES",
        "To speed up fiber",
        "To name networks"
      ],
      "why": "It could run on old devices through a firmware update."
    }
  ]
},
{
  "acronym": "TN",
  "name": "Twisted Nematic",
  "description": "A type of LCD screen that is cheap and fast. Colors look washed out from the side, so it suits budget and older gaming monitors.",
  "questions": [
    {
      "q": "A user on a budget wants a fast-response LCD and doesn't care about color accuracy. Which panel fits?",
      "answer": "TN",
      "wrong": [
        "IPS",
        "OLED",
        "VA"
      ],
      "why": "TN has traditionally been the cheapest and quickest LCD type."
    },
    {
      "q": "Colors on a monitor shift when it is viewed from the side. Which panel type is it most likely to be?",
      "answer": "TN",
      "wrong": [
        "IPS",
        "OLED",
        "Plasma"
      ],
      "why": "Narrow viewing angles are the main weakness of TN."
    },
    {
      "q": "Who should avoid a TN panel?",
      "answer": "A photo editor",
      "wrong": [
        "A competitive gamer",
        "A cashier",
        "A user of text-only terminals"
      ],
      "why": "Color accuracy matters in photo work, so IPS is better."
    }
  ]
},
{
  "acronym": "TOTP",
  "name": "Time-based One-time Password",
  "description": "A login code that changes about every 30 seconds. Apps like Google Authenticator and Microsoft Authenticator create them.",
  "questions": [
    {
      "q": "A user's authenticator codes are always rejected. What should be checked first?",
      "answer": "The phone's date and time",
      "wrong": [
        "The phone's ringtone",
        "The monitor's resolution",
        "The Wi-Fi name"
      ],
      "why": "Codes are calculated from the time, so a wrong clock gives wrong codes."
    },
    {
      "q": "How long is a typical TOTP code valid?",
      "answer": "30 seconds",
      "wrong": [
        "24 hours",
        "7 days",
        "Until it is changed"
      ],
      "why": "A stolen code is useless very soon."
    },
    {
      "q": "Why does TOTP work without a phone signal?",
      "answer": "The code is calculated on the device",
      "wrong": [
        "The code is printed on the SIM",
        "The bank calls you",
        "It uses satellite"
      ],
      "why": "The app and server share a secret and both know the time."
    }
  ]
},
{
  "acronym": "TPM",
  "name": "Trusted Platform Module",
  "description": "A security chip in a computer that safely stores encryption keys. BitLocker uses it, and Windows 11 requires it.",
  "questions": [
    {
      "q": "Which TPM version does Windows 11 require?",
      "answer": "2.0",
      "wrong": [
        "1.2",
        "1.0",
        "3.1"
      ],
      "why": "Windows 11 requires TPM 2.0."
    },
    {
      "q": "A PC that meets other requirements fails the Windows 11 check because no TPM is found. What should be tried first?",
      "answer": "Enable it in UEFI settings",
      "wrong": [
        "Replace the monitor",
        "Add more RAM",
        "Convert the disk to MBR"
      ],
      "why": "Many PCs have a firmware TPM that is turned off (Intel PTT or AMD fTPM)."
    },
    {
      "q": "After a motherboard replacement, BitLocker asks for a recovery key. Why?",
      "answer": "The key was held in the old board's TPM",
      "wrong": [
        "The SSD is worn out",
        "The PC has a virus",
        "The monitor changed"
      ],
      "why": "The new TPM doesn't have the key, so the recovery key is needed."
    }
  ]
},
{
  "acronym": "TXT",
  "name": "Text",
  "description": "A DNS record that holds text notes about a domain. It is used to prove you own the domain and for email security such as SPF.",
  "questions": [
    {
      "q": "A cloud service asks a company to prove it owns its domain. Which DNS record is usually added?",
      "answer": "TXT",
      "wrong": [
        "MX",
        "AAAA",
        "A"
      ],
      "why": "The provider gives a unique string to publish as a TXT record."
    },
    {
      "q": "Which email protections are stored in TXT records?",
      "answer": "SPF, DKIM, and DMARC",
      "wrong": [
        "POP3 and IMAP",
        "WEP and WPA",
        "FTP and SMB"
      ],
      "why": "All three publish their settings as text in DNS."
    },
    {
      "q": "A new TXT record was added, but the provider can't see it yet. What is the most likely reason?",
      "answer": "DNS changes haven't spread yet",
      "wrong": [
        "TXT records are private",
        "The domain is too long",
        "The browser is outdated"
      ],
      "why": "Changes can take time because of caching (the TTL value)."
    }
  ]
},
{
  "acronym": "UAC",
  "name": "User Account Control",
  "description": "The Windows pop-up that asks permission before an app makes big changes. It helps to stop harmful software from changing your system unnoticed.",
  "questions": [
    {
      "q": "A standard user tries to install software and sees a UAC prompt. What is needed?",
      "answer": "An administrator's user name and password",
      "wrong": [
        "A restart",
        "A Wi-Fi password",
        "A product key for Windows"
      ],
      "why": "Administrators only need to click Yes. Standard users need admin credentials."
    },
    {
      "q": "A UAC prompt appears when the user hasn't started anything. What should the user do?",
      "answer": "Click No and report it",
      "wrong": [
        "Click Yes",
        "Turn off UAC",
        "Enter the password"
      ],
      "why": "An unknown program may be trying to gain admin rights."
    },
    {
      "q": "What is the risk of turning off UAC?",
      "answer": "Malware can make changes without warning",
      "wrong": [
        "Windows will not start",
        "The screen dims",
        "Wi-Fi stops working"
      ],
      "why": "The prompt is an important barrier against silent changes."
    }
  ]
},
{
  "acronym": "UDP",
  "name": "User Datagram Protocol",
  "description": "A fast way to send data without checking that it all arrives. It suits live calls, games, and streaming, where speed matters most.",
  "questions": [
    {
      "q": "Why is UDP preferred for voice calls?",
      "answer": "It has low delay",
      "wrong": [
        "It resends lost data",
        "It guarantees order",
        "It encrypts data"
      ],
      "why": "Resending a lost sound would arrive too late to be useful."
    },
    {
      "q": "Which protocol uses UDP?",
      "answer": "TFTP",
      "wrong": [
        "FTP",
        "HTTP",
        "SSH"
      ],
      "why": "TFTP uses UDP 69. The others normally use TCP."
    },
    {
      "q": "What does \"connectionless\" mean for UDP?",
      "answer": "It sends without a handshake",
      "wrong": [
        "It needs no cable",
        "It has no port numbers",
        "It works offline"
      ],
      "why": "UDP doesn't set up a session first or confirm delivery."
    }
  ]
},
{
  "acronym": "UEFI",
  "name": "Unified Extensible Firmware Interface",
  "description": "The modern replacement for BIOS. It starts the computer faster, supports big drives, and has security features like Secure Boot.",
  "questions": [
    {
      "q": "Which UEFI feature stops unsigned boot software from loading?",
      "answer": "Secure Boot",
      "wrong": [
        "Fast Startup",
        "Overclocking",
        "Wake-on-LAN"
      ],
      "why": "It allows only trusted, signed boot loaders."
    },
    {
      "q": "Which advantage does UEFI have over a legacy BIOS?",
      "answer": "It can boot from drives over 2 TB",
      "wrong": [
        "It needs no firmware",
        "It works without a CPU",
        "It removes the need for an OS"
      ],
      "why": "UEFI supports GPT disks. It also offers mouse support and a graphical menu."
    },
    {
      "q": "How can a technician enter UEFI settings from within Windows 11?",
      "answer": "Advanced startup in recovery options",
      "wrong": [
        "Task Manager",
        "Disk Cleanup",
        "Event Viewer"
      ],
      "why": "Go to Settings > System > Recovery > Advanced startup, then UEFI Firmware Settings."
    }
  ]
},
{
  "acronym": "UPnP",
  "name": "Universal Plug and Play",
  "description": "Lets devices on a home network set themselves up, such as a game console opening router ports. It is convenient but can be a security risk.",
  "questions": [
    {
      "q": "A security review recommends disabling UPnP on a router. Why?",
      "answer": "Malware could open ports automatically",
      "wrong": [
        "It slows the CPU",
        "It uses up IP addresses",
        "It hides the SSID"
      ],
      "why": "UPnP makes changes without asking for approval."
    },
    {
      "q": "A game console reports a \"strict NAT\" problem. Which setting might fix it automatically?",
      "answer": "UPnP",
      "wrong": [
        "WEP",
        "MAC filtering",
        "APIPA"
      ],
      "why": "It lets the console open the ports it needs."
    },
    {
      "q": "UPnP is disabled, but a game server needs an incoming port. What should be done?",
      "answer": "Set up port forwarding manually",
      "wrong": [
        "Turn off the firewall",
        "Use a longer cable",
        "Remove the router"
      ],
      "why": "A manual rule opens only what is needed."
    }
  ]
},
{
  "acronym": "UPS",
  "name": "Uninterruptible Power Supply",
  "description": "A battery box that keeps equipment running for a short time when the power goes out. It gives you time to save work and shut down safely.",
  "questions": [
    {
      "q": "A server must stay up long enough to shut down safely in a blackout. What should be installed?",
      "answer": "A UPS",
      "wrong": [
        "A surge suppressor",
        "A power strip",
        "A larger PSU"
      ],
      "why": "A surge suppressor gives no power during an outage."
    },
    {
      "q": "Which device shouldn't be plugged into a UPS battery outlet?",
      "answer": "A laser printer",
      "wrong": [
        "A router",
        "A desktop PC",
        "A monitor"
      ],
      "why": "Its fuser draws a large current that can overload the UPS."
    },
    {
      "q": "A UPS now lasts only one minute during outages, down from ten. What is the likely fix?",
      "answer": "Replace its battery",
      "wrong": [
        "Replace the server",
        "Update the browser",
        "Change the outlet cover"
      ],
      "why": "UPS batteries wear out, usually after three to five years."
    }
  ]
},
{
  "acronym": "USB",
  "name": "Universal Serial Bus",
  "description": "The standard port for connecting keyboards, drives, phones, and more. It carries both data and power.",
  "questions": [
    {
      "q": "What is the maximum speed of USB 2.0?",
      "answer": "480 Mbps",
      "wrong": [
        "5 Gbps",
        "12 Mbps",
        "10 Gbps"
      ],
      "why": "USB 3.0 (3.2 Gen 1) runs at 5 Gbps."
    },
    {
      "q": "What color is often used to mark USB 3.0 ports?",
      "answer": "Blue",
      "wrong": [
        "White",
        "Black",
        "Yellow"
      ],
      "why": "USB 2.0 ports are often black."
    },
    {
      "q": "A bus-powered external drive keeps disconnecting on an unpowered hub. What is the best fix?",
      "answer": "Use a powered hub",
      "wrong": [
        "Use a longer cable",
        "Reformat the drive",
        "Lower the resolution"
      ],
      "why": "Several devices share one port's limited power on an unpowered hub."
    }
  ]
},
{
  "acronym": "USB-C",
  "name": "Universal Serial Bus Type C",
  "description": "A small, oval USB plug that fits either way up. It can carry data, video, and enough power to charge a laptop.",
  "questions": [
    {
      "q": "Which connector is reversible?",
      "answer": "USB-C",
      "wrong": [
        "USB-A",
        "Micro-USB",
        "Mini-USB"
      ],
      "why": "It can be inserted either way up."
    },
    {
      "q": "A monitor connected to a laptop's USB-C port shows no picture. The cable and monitor are good. What is the likely cause?",
      "answer": "The port doesn't support video output",
      "wrong": [
        "USB-C is power only",
        "The monitor needs an IP address",
        "The laptop has an SSD"
      ],
      "why": "The port must support DisplayPort Alt Mode, Thunderbolt, or USB4."
    },
    {
      "q": "A laptop charges slowly from a phone's USB-C charger. Why?",
      "answer": "The charger supplies too few watts",
      "wrong": [
        "The plug is upside down",
        "USB-C can't charge laptops",
        "The battery is full"
      ],
      "why": "Laptops often need 45-100 W through USB Power Delivery."
    }
  ]
},
{
  "acronym": "UTM",
  "name": "Unified Threat Management",
  "description": "One security box that does many jobs, such as firewall, antivirus, and web filtering. It suits smaller companies.",
  "questions": [
    {
      "q": "A small business wants a firewall, antivirus, and content filter in one device. What should it buy?",
      "answer": "A UTM appliance",
      "wrong": [
        "A KVM switch",
        "A patch panel",
        "A cable modem"
      ],
      "why": "A UTM combines several security functions."
    },
    {
      "q": "What is a drawback of using a UTM?",
      "answer": "It can be a single point of failure",
      "wrong": [
        "It needs many separate consoles",
        "It has no firewall",
        "It can't be updated"
      ],
      "why": "If it fails, all of its protections go at once."
    },
    {
      "q": "Where is a UTM normally placed?",
      "answer": "Between the internal network and the internet",
      "wrong": [
        "Inside each keyboard",
        "Behind the printer",
        "On the monitor arm"
      ],
      "why": "It inspects traffic going in and out."
    }
  ]
},
{
  "acronym": "VA",
  "name": "Vertical Alignment",
  "description": "A type of LCD screen with deep blacks and strong contrast. It sits between TN and IPS in color and viewing angle.",
  "questions": [
    {
      "q": "A user wants an LCD with the best contrast and dark blacks for movies. Which panel type fits?",
      "answer": "VA",
      "wrong": [
        "TN",
        "IPS",
        "CCFL"
      ],
      "why": "VA has the highest contrast among common LCD types."
    },
    {
      "q": "What is a common weakness of VA panels?",
      "answer": "Smearing in fast, dark scenes",
      "wrong": [
        "Very low contrast",
        "No color",
        "Needing no backlight"
      ],
      "why": "Dark pixel changes can be slow, which shows as ghosting."
    },
    {
      "q": "Which statement about VA panels is true?",
      "answer": "They still need a backlight",
      "wrong": [
        "They light each pixel separately",
        "They are a kind of projector",
        "They work only with VGA"
      ],
      "why": "VA is an LCD technology, and all LCDs need a backlight."
    }
  ]
},
{
  "acronym": "VDI",
  "name": "Virtual Desktop Infrastructure",
  "description": "Runs users' desktops on a central server instead of their own PCs. People can reach the same desktop from almost any device.",
  "questions": [
    {
      "q": "A company wants staff to use a full Windows desktop from thin clients, with all data kept in the data center. What should it use?",
      "answer": "VDI",
      "wrong": [
        "RAID",
        "PXE",
        "SOHO"
      ],
      "why": "The desktops run as virtual machines on servers."
    },
    {
      "q": "A VDI user's laptop is stolen. Why is company data safer?",
      "answer": "The data is on the server, not the laptop",
      "wrong": [
        "The laptop erases itself",
        "The laptop has no screen",
        "The data is printed"
      ],
      "why": "Only the screen image is sent to the device."
    },
    {
      "q": "What happens to VDI users when the network goes down?",
      "answer": "They can't reach their desktops",
      "wrong": [
        "Nothing changes",
        "Their PCs run faster",
        "Their files are deleted"
      ],
      "why": "VDI depends on a steady network connection."
    }
  ]
},
{
  "acronym": "VGA",
  "name": "Video Graphics Array",
  "description": "An old analog video connector, usually blue, with 15 pins. It carries picture only and is found on older monitors and projectors.",
  "questions": [
    {
      "q": "How many pins does a VGA connector have?",
      "answer": "15",
      "wrong": [
        "9",
        "24",
        "19"
      ],
      "why": "They are in three rows of five. HDMI has 19."
    },
    {
      "q": "A new laptop has only HDMI, and the projector has only VGA. What is needed?",
      "answer": "An active HDMI-to-VGA converter",
      "wrong": [
        "A passive VGA coupler",
        "A USB hub",
        "A crossover cable"
      ],
      "why": "HDMI is digital and VGA is analog, so the signal must be converted."
    },
    {
      "q": "Which is true of VGA?",
      "answer": "It is analog and has no sound",
      "wrong": [
        "It is digital with sound",
        "It supplies power",
        "It is reversible"
      ],
      "why": "Quality can also drop on long cables."
    }
  ]
},
{
  "acronym": "VLAN",
  "name": "Virtual LAN [Local Area Network]",
  "description": "Splits one physical network into separate groups. For example, guests and staff can use the same switch but not see each other.",
  "questions": [
    {
      "q": "A company wants to separate finance PCs from guest devices without buying new switches. What should be used?",
      "answer": "VLANs",
      "wrong": [
        "A hub",
        "DHCP reservations",
        "A repeater"
      ],
      "why": "A managed switch can divide its ports into separate networks."
    },
    {
      "q": "What is needed for devices on two VLANs to communicate?",
      "answer": "A router or layer 3 switch",
      "wrong": [
        "A longer cable",
        "An unmanaged hub",
        "A second monitor"
      ],
      "why": "Each VLAN is its own network, so traffic must be routed."
    },
    {
      "q": "What does a VLAN do to broadcast traffic?",
      "answer": "Keeps it within the VLAN",
      "wrong": [
        "Sends it to the internet",
        "Encrypts it",
        "Doubles it"
      ],
      "why": "Smaller broadcast domains improve performance."
    }
  ]
},
{
  "acronym": "VM",
  "name": "Virtual Machine",
  "description": "A computer made of software that runs inside a real one. You can use it to test software or run a different operating system safely.",
  "questions": [
    {
      "q": "What software creates and runs VMs?",
      "answer": "A hypervisor",
      "wrong": [
        "A web browser",
        "A defragmenter",
        "A firewall"
      ],
      "why": "Hyper-V, VMware, and VirtualBox are examples."
    },
    {
      "q": "A user can't start a 64-bit VM on a capable PC. Which setting should be checked?",
      "answer": "Virtualization support in the BIOS/UEFI",
      "wrong": [
        "The monitor's brightness",
        "The boot logo",
        "The printer port"
      ],
      "why": "Intel VT-x or AMD-V must be turned on."
    },
    {
      "q": "A technician wants to test risky software in a VM and undo any changes. What should be done first?",
      "answer": "Take a snapshot",
      "wrong": [
        "Delete the VM",
        "Turn off the host",
        "Defragment the disk"
      ],
      "why": "Reverting to the snapshot restores the earlier state."
    }
  ]
},
{
  "acronym": "VNC",
  "name": "Virtual Network Computing",
  "description": "A tool for seeing and controlling another computer's screen over a network. It works on Windows, Mac, and Linux.",
  "note": "CompTIA's list prints \"Virtual Network Computer\". The standard name is Virtual Network Computing.",
  "questions": [
    {
      "q": "Which port does VNC use by default?",
      "answer": "5900",
      "wrong": [
        "3389",
        "22",
        "8080"
      ],
      "why": "RDP uses 3389."
    },
    {
      "q": "A technician on Windows must share the screen of a Linux desktop. Which tool works across both?",
      "answer": "VNC",
      "wrong": [
        "gpedit",
        "BitLocker",
        "Hyper-V Manager"
      ],
      "why": "VNC works across platforms."
    },
    {
      "q": "What is the safest way to use basic VNC over the internet?",
      "answer": "Through a VPN or SSH tunnel",
      "wrong": [
        "Directly with no password",
        "On an open Wi-Fi network",
        "With the firewall off"
      ],
      "why": "Many VNC versions have weak or no encryption."
    }
  ]
},
{
  "acronym": "VoIP",
  "name": "Voice over Internet Protocol",
  "description": "Makes phone calls over the internet instead of phone lines. Office desk phones and apps like Teams or Zoom use it.",
  "questions": [
    {
      "q": "Which problem most affects VoIP call quality?",
      "answer": "Jitter",
      "wrong": [
        "Disk space",
        "Screen size",
        "Keyboard layout"
      ],
      "why": "Jitter is uneven packet delay, which makes speech choppy."
    },
    {
      "q": "How are VoIP desk phones commonly powered?",
      "answer": "By PoE",
      "wrong": [
        "By AA batteries",
        "By a USB-A port on the PC",
        "By the phone company's line"
      ],
      "why": "One Ethernet cable provides both network and power."
    },
    {
      "q": "What happens to office VoIP phones in a power cut, compared with old landline phones?",
      "answer": "They stop unless there is battery backup",
      "wrong": [
        "They keep working by themselves",
        "They switch to fax",
        "They work better"
      ],
      "why": "The switch, router, and phones all need power, so use a UPS."
    }
  ]
},
{
  "acronym": "VPN",
  "name": "Virtual Private Network",
  "description": "A private, encrypted tunnel through the internet. It lets people reach their work network safely from home or public Wi-Fi.",
  "questions": [
    {
      "q": "An employee must open internal files from a hotel's Wi-Fi. What should be used?",
      "answer": "A VPN",
      "wrong": [
        "A proxy with no encryption",
        "FTP",
        "Telnet"
      ],
      "why": "It encrypts traffic and connects the user to the company network."
    },
    {
      "q": "With a VPN connected, a user can reach work files but not the home printer. What is the likely reason?",
      "answer": "All traffic is going through the tunnel",
      "wrong": [
        "The printer is out of ink",
        "The VPN deleted the driver",
        "The PC has no IP address"
      ],
      "why": "This is a full tunnel. Split tunneling would allow local access as well."
    },
    {
      "q": "What does a VPN not protect against?",
      "answer": "Malware the user downloads",
      "wrong": [
        "Snooping on public Wi-Fi",
        "Reading traffic in transit",
        "The hotel seeing page contents"
      ],
      "why": "A VPN protects the connection, not the device."
    }
  ]
},
{
  "acronym": "VRAM",
  "name": "Video Random-access Memory",
  "description": "Memory used only by the graphics card. It holds images and textures, so games and 4K screens need more of it.",
  "questions": [
    {
      "q": "A game stutters only at 4K with high-quality textures. What is the GPU probably short of?",
      "answer": "VRAM",
      "wrong": [
        "RPM",
        "Bandwidth on the NIC",
        "CMOS memory"
      ],
      "why": "High-resolution textures quickly fill video memory."
    },
    {
      "q": "Where does integrated graphics get its video memory?",
      "answer": "From system RAM",
      "wrong": [
        "From the SSD label",
        "From the monitor",
        "From the router"
      ],
      "why": "This leaves a little less RAM for programs."
    },
    {
      "q": "How can a desktop user normally get more VRAM?",
      "answer": "Install a better graphics card",
      "wrong": [
        "Add a second monitor",
        "Insert a VRAM stick",
        "Defragment the drive"
      ],
      "why": "VRAM is soldered to the card and can't be upgraded."
    }
  ]
},
{
  "acronym": "WAN",
  "name": "Wide Area Network",
  "description": "A network that connects places far apart, such as offices in different cities. The internet is the largest one.",
  "questions": [
    {
      "q": "A company links its New York and London offices. Which type of network is this?",
      "answer": "WAN",
      "wrong": [
        "LAN",
        "PAN",
        "WLAN"
      ],
      "why": "It spans a large geographic distance."
    },
    {
      "q": "What should be plugged into the WAN port of a home router?",
      "answer": "The modem or ONT",
      "wrong": [
        "A printer",
        "A desktop PC",
        "A second monitor"
      ],
      "why": "The WAN port faces the internet, and the LAN ports face your devices."
    },
    {
      "q": "A router's status page shows a WAN IP address of 0.0.0.0. What does this suggest?",
      "answer": "It isn't getting an address from the ISP",
      "wrong": [
        "The Wi-Fi password is wrong",
        "A PC has a virus",
        "The LAN is full"
      ],
      "why": "Restart the modem and router, then contact the ISP."
    }
  ]
},
{
  "acronym": "WAP",
  "name": "Wireless Access Point",
  "description": "A device that adds Wi-Fi to a wired network. It means the same as \"access point\" (AP).",
  "questions": [
    {
      "q": "What does a WAP connect?",
      "answer": "Wireless devices to a wired network",
      "wrong": [
        "Two monitors",
        "Phones to satellites",
        "A PC to a UPS"
      ],
      "why": "It acts as a bridge between Wi-Fi and Ethernet."
    },
    {
      "q": "Where is the best place for a single WAP in an office?",
      "answer": "In a central, high, open spot",
      "wrong": [
        "In a metal cabinet",
        "Behind a microwave",
        "In a basement corner"
      ],
      "why": "Metal, walls, and microwaves weaken the signal."
    },
    {
      "q": "Wi-Fi signal from a WAP spreads into the parking lot. What should be changed?",
      "answer": "Lower its transmit power",
      "wrong": [
        "Add an IP address",
        "Turn off DHCP",
        "Use WEP"
      ],
      "why": "Reducing power or using directional antennas limits coverage."
    }
  ]
},
{
  "acronym": "WEP",
  "name": "Wired Equivalent Privacy",
  "description": "The first Wi-Fi security method, now badly broken. It can be cracked in minutes, so never use it.",
  "questions": [
    {
      "q": "An old router offers WEP, WPA, and WPA2. Which should be chosen?",
      "answer": "WPA2",
      "wrong": [
        "WEP",
        "WPA",
        "Open"
      ],
      "why": "WPA2 with AES is the strongest of those listed."
    },
    {
      "q": "Why is WEP insecure?",
      "answer": "Its keys can be recovered from captured traffic",
      "wrong": [
        "It uses AES",
        "It needs a RADIUS server",
        "Its range is too long"
      ],
      "why": "WEP uses the RC4 cipher with short, repeating initialization vectors."
    },
    {
      "q": "A device supports only WEP and can't be updated. What is the best recommendation?",
      "answer": "Replace the device",
      "wrong": [
        "Switch the whole network to WEP",
        "Remove the Wi-Fi password",
        "Hide the SSID"
      ],
      "why": "Lowering security for one device would put everyone at risk."
    }
  ]
},
{
  "acronym": "WinRM",
  "name": "Windows Remote Management",
  "description": "Lets administrators run commands on other Windows computers over the network. PowerShell uses it for remote control.",
  "questions": [
    {
      "q": "Which ports does WinRM use?",
      "answer": "5985 and 5986",
      "wrong": [
        "3389 and 3390",
        "22 and 23",
        "137 and 139"
      ],
      "why": "5985 is for HTTP and 5986 is for HTTPS."
    },
    {
      "q": "Which tool relies on WinRM to run commands on remote PCs?",
      "answer": "PowerShell remoting",
      "wrong": [
        "Paint",
        "Disk Cleanup",
        "Windows Memory Diagnostic"
      ],
      "why": "Enter-PSSession and Invoke-Command use it."
    },
    {
      "q": "Which command turns on WinRM for PowerShell on a PC?",
      "answer": "Enable-PSRemoting",
      "wrong": [
        "ipconfig /all",
        "sfc /scannow",
        "chkdsk /r"
      ],
      "why": "It starts the service and adds the firewall rules."
    }
  ]
},
{
  "acronym": "WISP",
  "name": "Wireless Internet Service Provider",
  "description": "A company that delivers internet by radio signal from a tower to an antenna on your building. It is common in rural areas without cable or fiber.",
  "note": "CompTIA's list prints \"Written Internet Service Provider\". The networking term is Wireless Internet Service Provider.",
  "questions": [
    {
      "q": "A farm has no cable, fiber, or DSL but can see a tower a few miles away. Which service is a good fit?",
      "answer": "A WISP",
      "wrong": [
        "A cable ISP",
        "A PAN",
        "A VLAN"
      ],
      "why": "Fixed wireless needs no cable to the property."
    },
    {
      "q": "What does a WISP customer usually need on the roof?",
      "answer": "An antenna aimed at the tower",
      "wrong": [
        "A coax splitter",
        "A solar panel",
        "A phone filter"
      ],
      "why": "Line of sight gives the best signal."
    },
    {
      "q": "A WISP customer's connection gets worse every summer as trees grow leaves. Why?",
      "answer": "Leaves block the line of sight",
      "wrong": [
        "The router overheats in shade",
        "The cable shrinks",
        "DNS changes by season"
      ],
      "why": "Moving or raising the antenna may help."
    }
  ]
},
{
  "acronym": "WLAN",
  "name": "Wireless LAN [Local Area Network]",
  "description": "A local network that uses Wi-Fi instead of cables. Your home Wi-Fi is one.",
  "questions": [
    {
      "q": "Which family of standards defines WLANs?",
      "answer": "802.11",
      "wrong": [
        "802.3",
        "802.15",
        "RS-232"
      ],
      "why": "802.3 is wired Ethernet."
    },
    {
      "q": "Which band gives a WLAN the longest range?",
      "answer": "2.4 GHz",
      "wrong": [
        "5 GHz",
        "6 GHz",
        "60 GHz"
      ],
      "why": "Lower frequencies travel farther and pass through walls better, but are slower."
    },
    {
      "q": "A WLAN on 2.4 GHz is slow in a crowded apartment building. What should be tried?",
      "answer": "Move devices to 5 or 6 GHz",
      "wrong": [
        "Use WEP",
        "Hide the SSID",
        "Use channel 3"
      ],
      "why": "These bands have more channels and less interference."
    }
  ]
},
{
  "acronym": "WPA",
  "name": "Wi-Fi Protected Access",
  "description": "The security that protects Wi-Fi with a password and encryption. WPA3 is the newest version, WPA2 is still common, and the original WPA is outdated.",
  "questions": [
    {
      "q": "Which offers the strongest security for a home Wi-Fi network?",
      "answer": "WPA3-Personal",
      "wrong": [
        "WPA2-Personal with TKIP",
        "WPA",
        "WEP"
      ],
      "why": "WPA3 uses SAE, which resists offline password guessing."
    },
    {
      "q": "Some older devices can't join a WPA3 network. What is the best setting?",
      "answer": "WPA2/WPA3 mixed mode",
      "wrong": [
        "WEP",
        "An open network",
        "WPA with TKIP"
      ],
      "why": "Newer devices use WPA3 and older ones use WPA2."
    },
    {
      "q": "What does WPA2-Personal use to authenticate users?",
      "answer": "A pre-shared key",
      "wrong": [
        "A RADIUS server",
        "A smart card",
        "A fingerprint"
      ],
      "why": "Everyone uses the same password. Enterprise mode uses RADIUS."
    }
  ]
},
{
  "acronym": "WWAN",
  "name": "Wireless Wide Area Network",
  "description": "Wireless internet over a large area, using mobile phone networks. Laptops with a cellular card use it to go online almost anywhere.",
  "questions": [
    {
      "q": "A salesperson's laptop must connect anywhere without a phone hotspot. What should it include?",
      "answer": "A WWAN card",
      "wrong": [
        "A WLAN card only",
        "A Bluetooth adapter",
        "An RJ45 port"
      ],
      "why": "The card uses a SIM or eSIM to reach the cellular network."
    },
    {
      "q": "A technician installs a WWAN card in a laptop. What else is needed for service?",
      "answer": "A SIM or eSIM with a data plan",
      "wrong": [
        "A DSL filter",
        "A coax cable",
        "A PoE switch"
      ],
      "why": "The carrier must recognize the device as a subscriber."
    },
    {
      "q": "After a laptop's WWAN card is replaced, its signal is very poor. What should be checked?",
      "answer": "The antenna leads",
      "wrong": [
        "The keyboard cable",
        "The CMOS battery",
        "The speakers"
      ],
      "why": "The small wires to the card may be loose or on the wrong connector."
    }
  ]
},
{
  "acronym": "XaaS",
  "name": "Anything As A Service",
  "description": "A catch-all name for anything delivered over the internet by subscription, such as software, storage, or desktops.",
  "questions": [
    {
      "q": "Which term covers all cloud subscription services in general?",
      "answer": "XaaS",
      "wrong": [
        "IaaS",
        "PaaS",
        "FaaS"
      ],
      "why": "The X stands for \"anything\"."
    },
    {
      "q": "What is a financial benefit of XaaS?",
      "answer": "Regular payments replace large up-front costs",
      "wrong": [
        "Everything is free",
        "Costs never change",
        "You own the hardware"
      ],
      "why": "Spending moves from capital expense to operating expense."
    },
    {
      "q": "Which is an example of XaaS?",
      "answer": "Desktop as a Service",
      "wrong": [
        "A boxed copy of a game",
        "A patch cable",
        "A USB flash drive"
      ],
      "why": "Any service delivered on demand over the network counts."
    }
  ]
},
{
  "acronym": "XDR",
  "name": "Extended Detection and Response",
  "description": "Security that watches everything together: computers, email, network, and cloud. It links the clues to spot attacks that a single tool might miss.",
  "questions": [
    {
      "q": "What does XDR do that EDR alone doesn't?",
      "answer": "Combines data from email, network, and cloud",
      "wrong": [
        "Scans only one laptop",
        "Replaces the firewall",
        "Backs up files"
      ],
      "why": "EDR covers endpoints only."
    },
    {
      "q": "A phishing email leads to an infected PC and then a strange cloud login. Which tool best links these events?",
      "answer": "XDR",
      "wrong": [
        "KVM",
        "NTP",
        "RMM"
      ],
      "why": "XDR correlates events from several layers into one incident."
    },
    {
      "q": "What is a benefit of XDR for a busy security team?",
      "answer": "Fewer separate alerts to investigate",
      "wrong": [
        "More passwords to manage",
        "No need for updates",
        "No need for backups"
      ],
      "why": "Related alerts are grouped into one story."
    }
  ]
},
{
  "acronym": "XFS",
  "name": "Extended File System",
  "description": "A fast Linux file system made for very large files and drives. Red Hat Enterprise Linux uses it by default.",
  "note": "Not to be confused with ext4 (Fourth Extended File System), the other common Linux file system.",
  "questions": [
    {
      "q": "Which operating system commonly uses XFS?",
      "answer": "Linux",
      "wrong": [
        "Windows",
        "iOS",
        "Android phones only"
      ],
      "why": "Windows uses NTFS and Apple devices use APFS."
    },
    {
      "q": "A Linux server will store very large video files. Which file system is a good choice?",
      "answer": "XFS",
      "wrong": [
        "FAT32",
        "NTFS",
        "HFS+"
      ],
      "why": "XFS handles large files and parallel access well."
    },
    {
      "q": "What is a known limitation of XFS?",
      "answer": "Shrinking a volume isn't generally supported",
      "wrong": [
        "Files are limited to 4 GB",
        "It has no journaling",
        "It works only on USB drives"
      ],
      "why": "It can be grown while in use, but making it smaller usually means backup and re-creation."
    }
  ]
},
{
  "acronym": "XSS",
  "name": "Cross-site Scripting",
  "description": "An attack that hides harmful code in a trusted website. The code runs in visitors' browsers and can steal their logins.",
  "note": "CompTIA's list prints \"XXS\". The correct abbreviation is XSS.",
  "questions": [
    {
      "q": "An attacker posts a comment containing a script, and it runs in every visitor's browser. Which attack is this?",
      "answer": "XSS",
      "wrong": [
        "SQL injection",
        "DDoS",
        "Brute force"
      ],
      "why": "The script is stored on the site and runs on visitors' devices."
    },
    {
      "q": "How does XSS differ from SQL injection?",
      "answer": "It targets users' browsers, not the database",
      "wrong": [
        "It works only on Linux",
        "It needs physical access",
        "It sends spam texts"
      ],
      "why": "SQL injection attacks the site's database."
    },
    {
      "q": "What should developers do to prevent XSS?",
      "answer": "Validate input and encode output",
      "wrong": [
        "Hide the SSID",
        "Use a faster server",
        "Use HTTP"
      ],
      "why": "The browser then shows the input as text instead of running it."
    }
  ]
}
];
