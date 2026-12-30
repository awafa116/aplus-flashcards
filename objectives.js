// CompTIA A+ 220-1201 exam objectives (v4.0). Saved progress and notes are keyed by "id":
// change "text" freely, but keep an item's "id" the same.
const OBJECTIVES = [
 {
  "id": "1",
  "name": "Mobile Devices",
  "sections": [
   {
    "id": "1.1",
    "name": "Given a scenario, monitor mobile device hardware and use appropriate replacement techniques.",
    "items": [
     {
      "id": "1.1/battery",
      "text": "Battery"
     },
     {
      "id": "1.1/keyboard-keys",
      "text": "Keyboard/keys"
     },
     {
      "id": "1.1/random-access-memory-ram",
      "text": "Random-access memory (RAM)"
     },
     {
      "id": "1.1/hard-disk-drive-hdd-solid-state-drive-ssd",
      "text": "Hard disk drive (HDD)/solid-state drive (SSD)"
     },
     {
      "id": "1.1/wireless-cards",
      "text": "Wireless cards"
     },
     {
      "id": "1.1/physical-privacy-and-security-components",
      "text": "Physical privacy and security components",
      "items": [
       {
        "id": "1.1/physical-privacy-and-security-components/biometrics",
        "text": "Biometrics"
       },
       {
        "id": "1.1/physical-privacy-and-security-components/near-field-scanner-features",
        "text": "Near-field scanner features"
       }
      ]
     },
     {
      "id": "1.1/wi-fi-antenna-connector-placement",
      "text": "Wi-Fi antenna connector/placement"
     },
     {
      "id": "1.1/camera-webcam",
      "text": "Camera/webcam"
     },
     {
      "id": "1.1/microphone",
      "text": "Microphone"
     }
    ]
   },
   {
    "id": "1.2",
    "name": "Compare and contrast accessories and connectivity options for mobile devices.",
    "items": [
     {
      "id": "1.2/connection-methods",
      "text": "Connection methods",
      "items": [
       {
        "id": "1.2/connection-methods/universal-serial-bus-usb-usb-c-microusb-miniusb",
        "text": "Universal Serial Bus (USB)/USB-C/microUSB/miniUSB"
       },
       {
        "id": "1.2/connection-methods/lightning",
        "text": "Lightning"
       },
       {
        "id": "1.2/connection-methods/near-field-communication-nfc",
        "text": "Near-field communication (NFC)"
       },
       {
        "id": "1.2/connection-methods/bluetooth",
        "text": "Bluetooth"
       },
       {
        "id": "1.2/connection-methods/tethering-hotspot",
        "text": "Tethering/hotspot"
       }
      ]
     },
     {
      "id": "1.2/accessories",
      "text": "Accessories",
      "items": [
       {
        "id": "1.2/accessories/stylus",
        "text": "Stylus"
       },
       {
        "id": "1.2/accessories/headsets",
        "text": "Headsets"
       },
       {
        "id": "1.2/accessories/speakers",
        "text": "Speakers"
       },
       {
        "id": "1.2/accessories/webcam",
        "text": "Webcam"
       }
      ]
     },
     {
      "id": "1.2/docking-station",
      "text": "Docking station"
     },
     {
      "id": "1.2/port-replicator",
      "text": "Port replicator"
     },
     {
      "id": "1.2/trackpad-drawing-pad-track-points",
      "text": "Trackpad/drawing pad/track points"
     }
    ]
   },
   {
    "id": "1.3",
    "name": "Given a scenario, configure basic mobile device network connectivity and provide application support.",
    "items": [
     {
      "id": "1.3/wireless-cellular-data-network-enable-disable",
      "text": "Wireless/cellular data network (enable/disable)",
      "items": [
       {
        "id": "1.3/wireless-cellular-data-network-enable-disable/3g-4g-5g",
        "text": "3G/4G/5G"
       },
       {
        "id": "1.3/wireless-cellular-data-network-enable-disable/hotspot",
        "text": "Hotspot"
       },
       {
        "id": "1.3/wireless-cellular-data-network-enable-disable/wi-fi",
        "text": "Wi-Fi"
       },
       {
        "id": "1.3/wireless-cellular-data-network-enable-disable/subscriber-identity-module-sim-esim",
        "text": "Subscriber Identity Module (SIM)/eSIM"
       }
      ]
     },
     {
      "id": "1.3/bluetooth",
      "text": "Bluetooth",
      "items": [
       {
        "id": "1.3/bluetooth/enable-bluetooth",
        "text": "Enable Bluetooth"
       },
       {
        "id": "1.3/bluetooth/enable-pairing",
        "text": "Enable pairing"
       },
       {
        "id": "1.3/bluetooth/find-a-device-for-pairing",
        "text": "Find a device for pairing"
       },
       {
        "id": "1.3/bluetooth/enter-the-appropriate-personal-identification-number-pin-code",
        "text": "Enter the appropriate personal identification number (PIN) code"
       },
       {
        "id": "1.3/bluetooth/test-connectivity",
        "text": "Test connectivity"
       }
      ]
     },
     {
      "id": "1.3/location-services",
      "text": "Location services",
      "items": [
       {
        "id": "1.3/location-services/global-positioning-system-gps-services",
        "text": "Global positioning system (GPS) services"
       },
       {
        "id": "1.3/location-services/cellular-location-services",
        "text": "Cellular location services"
       }
      ]
     },
     {
      "id": "1.3/mobile-device-management-mdm",
      "text": "Mobile device management (MDM)",
      "items": [
       {
        "id": "1.3/mobile-device-management-mdm/device-configurations",
        "text": "Device configurations",
        "items": [
         {
          "id": "1.3/mobile-device-management-mdm/device-configurations/corporate",
          "text": "Corporate"
         },
         {
          "id": "1.3/mobile-device-management-mdm/device-configurations/bring-your-own-device-byod",
          "text": "Bring your own device (BYOD)"
         }
        ]
       },
       {
        "id": "1.3/mobile-device-management-mdm/policy-enforcement",
        "text": "Policy enforcement"
       },
       {
        "id": "1.3/mobile-device-management-mdm/corporate-applications",
        "text": "Corporate applications"
       }
      ]
     },
     {
      "id": "1.3/mobile-device-synchronization",
      "text": "Mobile device synchronization",
      "items": [
       {
        "id": "1.3/mobile-device-synchronization/recognizing-data-caps",
        "text": "Recognizing data caps"
       },
       {
        "id": "1.3/mobile-device-synchronization/calendar",
        "text": "Calendar"
       },
       {
        "id": "1.3/mobile-device-synchronization/contacts",
        "text": "Contacts"
       },
       {
        "id": "1.3/mobile-device-synchronization/business-applications",
        "text": "Business applications",
        "items": [
         {
          "id": "1.3/mobile-device-synchronization/business-applications/mail",
          "text": "Mail"
         },
         {
          "id": "1.3/mobile-device-synchronization/business-applications/cloud-storage",
          "text": "Cloud storage"
         }
        ]
       }
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "2",
  "name": "Networking",
  "sections": [
   {
    "id": "2.1",
    "name": "Compare and contrast Transmission Control Protocol (TCP) and User Datagram Protocol (UDP) ports, protocols, and their purposes.",
    "items": [
     {
      "id": "2.1/ports-and-protocols",
      "text": "Ports and protocols",
      "items": [
       {
        "id": "2.1/ports-and-protocols/20-21-file-transfer-protocol-ftp",
        "text": "20-21 – File Transfer Protocol (FTP)"
       },
       {
        "id": "2.1/ports-and-protocols/22-secure-shell-ssh",
        "text": "22 – Secure Shell (SSH)"
       },
       {
        "id": "2.1/ports-and-protocols/23-telnet",
        "text": "23 – Telnet"
       },
       {
        "id": "2.1/ports-and-protocols/25-simple-mail-transfer-protocol-smtp",
        "text": "25 – Simple Mail Transfer Protocol (SMTP)"
       },
       {
        "id": "2.1/ports-and-protocols/53-domain-name-system-dns",
        "text": "53 – Domain Name System (DNS)"
       },
       {
        "id": "2.1/ports-and-protocols/67-68-dynamic-host-configuration-protocol-dhcp",
        "text": "67/68 – Dynamic Host Configuration Protocol (DHCP)"
       },
       {
        "id": "2.1/ports-and-protocols/80-hypertext-transfer-protocol-http",
        "text": "80 – Hypertext Transfer Protocol (HTTP)"
       },
       {
        "id": "2.1/ports-and-protocols/110-post-office-protocol-3-pop3",
        "text": "110 – Post Office Protocol 3 (POP3)"
       },
       {
        "id": "2.1/ports-and-protocols/143-internet-mail-access-protocol-imap",
        "text": "143 – Internet Mail Access Protocol (IMAP)"
       },
       {
        "id": "2.1/ports-and-protocols/137-139-network-basic-input-output-system-netbios-netbios-over-tcp-ip-netbt",
        "text": "137-139 Network Basic Input/Output System (NetBIOS)/NetBIOS over TCP/IP (NetBT)"
       },
       {
        "id": "2.1/ports-and-protocols/389-lightweight-directory-access-protocol-ldap",
        "text": "389 – Lightweight Directory Access Protocol (LDAP)"
       },
       {
        "id": "2.1/ports-and-protocols/443-hypertext-transfer-protocol-secure-https",
        "text": "443 – Hypertext Transfer Protocol Secure (HTTPS)"
       },
       {
        "id": "2.1/ports-and-protocols/445-server-message-block-smb-common-internet-file-system-cifs",
        "text": "445 – Server Message Block (SMB)/Common Internet File System (CIFS)"
       },
       {
        "id": "2.1/ports-and-protocols/3389-remote-desktop-protocol-rdp",
        "text": "3389 – Remote Desktop Protocol (RDP)"
       }
      ]
     },
     {
      "id": "2.1/tcp-vs-udp",
      "text": "TCP vs. UDP"
     }
    ]
   },
   {
    "id": "2.2",
    "name": "Explain wireless networking technologies.",
    "items": [
     {
      "id": "2.2/frequencies",
      "text": "Frequencies",
      "items": [
       {
        "id": "2.2/frequencies/2-4ghz",
        "text": "2.4GHz"
       },
       {
        "id": "2.2/frequencies/5ghz",
        "text": "5GHz"
       },
       {
        "id": "2.2/frequencies/6ghz",
        "text": "6GHz"
       }
      ]
     },
     {
      "id": "2.2/channels",
      "text": "Channels",
      "items": [
       {
        "id": "2.2/channels/regulations",
        "text": "Regulations"
       },
       {
        "id": "2.2/channels/channel-selection",
        "text": "Channel selection",
        "items": [
         {
          "id": "2.2/channels/channel-selection/widths",
          "text": "Widths"
         },
         {
          "id": "2.2/channels/channel-selection/frequencies",
          "text": "Frequencies"
         },
         {
          "id": "2.2/channels/channel-selection/bands",
          "text": "Bands"
         }
        ]
       }
      ]
     },
     {
      "id": "2.2/bluetooth",
      "text": "Bluetooth"
     },
     {
      "id": "2.2/802-11-standards",
      "text": "802.11 standards"
     },
     {
      "id": "2.2/nfc",
      "text": "NFC"
     },
     {
      "id": "2.2/radio-frequency-identification-rfid",
      "text": "Radio-frequency identification (RFID)"
     }
    ]
   },
   {
    "id": "2.3",
    "name": "Summarize services provided by networked hosts.",
    "items": [
     {
      "id": "2.3/server-roles",
      "text": "Server roles",
      "items": [
       {
        "id": "2.3/server-roles/dns",
        "text": "DNS"
       },
       {
        "id": "2.3/server-roles/dhcp",
        "text": "DHCP"
       },
       {
        "id": "2.3/server-roles/fileshare",
        "text": "Fileshare"
       },
       {
        "id": "2.3/server-roles/print-servers",
        "text": "Print servers"
       },
       {
        "id": "2.3/server-roles/mail-servers",
        "text": "Mail servers"
       },
       {
        "id": "2.3/server-roles/syslog",
        "text": "Syslog"
       },
       {
        "id": "2.3/server-roles/web-servers",
        "text": "Web servers"
       },
       {
        "id": "2.3/server-roles/authentication-authorization-and-accounting-aaa",
        "text": "Authentication, Authorization, and Accounting (AAA)"
       },
       {
        "id": "2.3/server-roles/database-servers",
        "text": "Database servers"
       },
       {
        "id": "2.3/server-roles/network-time-protocol-ntp",
        "text": "Network Time Protocol (NTP)"
       }
      ]
     },
     {
      "id": "2.3/internet-appliances",
      "text": "Internet appliances",
      "items": [
       {
        "id": "2.3/internet-appliances/spam-gateways",
        "text": "Spam gateways"
       },
       {
        "id": "2.3/internet-appliances/unified-threat-management-utm",
        "text": "Unified threat management (UTM)"
       },
       {
        "id": "2.3/internet-appliances/load-balancers",
        "text": "Load balancers"
       },
       {
        "id": "2.3/internet-appliances/proxy-servers",
        "text": "Proxy servers"
       }
      ]
     },
     {
      "id": "2.3/legacy-embedded-systems",
      "text": "Legacy/embedded systems",
      "items": [
       {
        "id": "2.3/legacy-embedded-systems/supervisory-control-and-data-acquisition-scada",
        "text": "Supervisory control and data acquisition (SCADA)"
       }
      ]
     },
     {
      "id": "2.3/internet-of-things-iot-devices",
      "text": "Internet of Things (IoT) devices"
     }
    ]
   },
   {
    "id": "2.4",
    "name": "Explain common network configuration concepts.",
    "items": [
     {
      "id": "2.4/dns",
      "text": "DNS",
      "items": [
       {
        "id": "2.4/dns/a",
        "text": "A"
       },
       {
        "id": "2.4/dns/aaaa",
        "text": "AAAA"
       },
       {
        "id": "2.4/dns/canonical-name-cname",
        "text": "Canonical Name (CNAME)"
       },
       {
        "id": "2.4/dns/mail-exchanger-mx",
        "text": "Mail exchanger (MX)"
       },
       {
        "id": "2.4/dns/text-txt",
        "text": "Text (TXT)",
        "items": [
         {
          "id": "2.4/dns/text-txt/spam-management",
          "text": "Spam management",
          "items": [
           {
            "id": "2.4/dns/text-txt/spam-management/domainkeys-identified-mail-dkim",
            "text": "DomainKeys Identified Mail (DKIM)"
           },
           {
            "id": "2.4/dns/text-txt/spam-management/sender-policy-framework-spf",
            "text": "Sender Policy Framework (SPF)"
           },
           {
            "id": "2.4/dns/text-txt/spam-management/domain-based-message-authentication-reporting-and-conformance-dmarc",
            "text": "Domain-based Message Authentication, Reporting, and Conformance (DMARC)"
           }
          ]
         }
        ]
       }
      ]
     },
     {
      "id": "2.4/dhcp",
      "text": "DHCP",
      "items": [
       {
        "id": "2.4/dhcp/leases",
        "text": "Leases"
       },
       {
        "id": "2.4/dhcp/reservations",
        "text": "Reservations"
       },
       {
        "id": "2.4/dhcp/scope",
        "text": "Scope"
       },
       {
        "id": "2.4/dhcp/exclusions",
        "text": "Exclusions"
       }
      ]
     },
     {
      "id": "2.4/virtual-lan-local-area-network-vlan",
      "text": "Virtual LAN [local area network] (VLAN)"
     },
     {
      "id": "2.4/virtual-private-network-vpn",
      "text": "Virtual private network (VPN)"
     }
    ]
   },
   {
    "id": "2.5",
    "name": "Compare and contrast common networking hardware devices.",
    "items": [
     {
      "id": "2.5/routers",
      "text": "Routers"
     },
     {
      "id": "2.5/switches",
      "text": "Switches",
      "items": [
       {
        "id": "2.5/switches/managed",
        "text": "Managed"
       },
       {
        "id": "2.5/switches/unmanaged",
        "text": "Unmanaged"
       }
      ]
     },
     {
      "id": "2.5/access-points",
      "text": "Access points"
     },
     {
      "id": "2.5/patch-panel",
      "text": "Patch panel"
     },
     {
      "id": "2.5/firewall",
      "text": "Firewall"
     },
     {
      "id": "2.5/power-over-ethernet-poe",
      "text": "Power over Ethernet (PoE)",
      "items": [
       {
        "id": "2.5/power-over-ethernet-poe/injectors",
        "text": "Injectors"
       },
       {
        "id": "2.5/power-over-ethernet-poe/switch",
        "text": "Switch"
       },
       {
        "id": "2.5/power-over-ethernet-poe/poe-standards",
        "text": "PoE standards"
       }
      ]
     },
     {
      "id": "2.5/cable-modem",
      "text": "Cable modem"
     },
     {
      "id": "2.5/digital-subscriber-line-dsl",
      "text": "Digital subscriber line (DSL)"
     },
     {
      "id": "2.5/optical-network-terminal-ont",
      "text": "Optical network terminal (ONT)"
     },
     {
      "id": "2.5/network-interface-card-nic",
      "text": "Network interface card (NIC)",
      "items": [
       {
        "id": "2.5/network-interface-card-nic/physical-media-access-control-mac-address",
        "text": "Physical media access control (MAC) address"
       }
      ]
     }
    ]
   },
   {
    "id": "2.6",
    "name": "Given a scenario, configure basic wired/wireless small office/home office (SOHO) networks.",
    "items": [
     {
      "id": "2.6/internet-protocol-ip-addressing",
      "text": "Internet Protocol (IP) addressing",
      "items": [
       {
        "id": "2.6/internet-protocol-ip-addressing/ipv4",
        "text": "IPv4",
        "items": [
         {
          "id": "2.6/internet-protocol-ip-addressing/ipv4/private-addresses",
          "text": "Private addresses"
         },
         {
          "id": "2.6/internet-protocol-ip-addressing/ipv4/public-addresses",
          "text": "Public addresses"
         }
        ]
       },
       {
        "id": "2.6/internet-protocol-ip-addressing/ipv6",
        "text": "IPv6"
       },
       {
        "id": "2.6/internet-protocol-ip-addressing/automatic-private-ip-addressing-apipa",
        "text": "Automatic Private IP Addressing (APIPA)"
       },
       {
        "id": "2.6/internet-protocol-ip-addressing/static",
        "text": "Static"
       },
       {
        "id": "2.6/internet-protocol-ip-addressing/dynamic",
        "text": "Dynamic"
       },
       {
        "id": "2.6/internet-protocol-ip-addressing/subnet-mask",
        "text": "Subnet mask"
       },
       {
        "id": "2.6/internet-protocol-ip-addressing/gateway",
        "text": "Gateway"
       }
      ]
     }
    ]
   },
   {
    "id": "2.7",
    "name": "Compare and contrast internet connection types, network types, and their characteristics.",
    "items": [
     {
      "id": "2.7/internet-connection-types",
      "text": "Internet connection types",
      "items": [
       {
        "id": "2.7/internet-connection-types/satellite",
        "text": "Satellite"
       },
       {
        "id": "2.7/internet-connection-types/fiber",
        "text": "Fiber"
       },
       {
        "id": "2.7/internet-connection-types/cable",
        "text": "Cable"
       },
       {
        "id": "2.7/internet-connection-types/dsl",
        "text": "DSL"
       },
       {
        "id": "2.7/internet-connection-types/cellular",
        "text": "Cellular"
       },
       {
        "id": "2.7/internet-connection-types/wireless-internet-service-provider-wisp",
        "text": "Wireless internet service provider (WISP)"
       }
      ]
     },
     {
      "id": "2.7/network-types",
      "text": "Network types",
      "items": [
       {
        "id": "2.7/network-types/lan",
        "text": "LAN"
       },
       {
        "id": "2.7/network-types/wide-area-network-wan",
        "text": "Wide area network (WAN)"
       },
       {
        "id": "2.7/network-types/personal-area-network-pan",
        "text": "Personal area network (PAN)"
       },
       {
        "id": "2.7/network-types/metropolitan-area-network-man",
        "text": "Metropolitan area network (MAN)"
       },
       {
        "id": "2.7/network-types/storage-area-network-san",
        "text": "Storage area network (SAN)"
       },
       {
        "id": "2.7/network-types/wireless-local-area-network-wlan",
        "text": "Wireless local area network (WLAN)"
       }
      ]
     }
    ]
   },
   {
    "id": "2.8",
    "name": "Explain networking tools and their purposes.",
    "items": [
     {
      "id": "2.8/crimper",
      "text": "Crimper"
     },
     {
      "id": "2.8/cable-stripper",
      "text": "Cable stripper"
     },
     {
      "id": "2.8/wi-fi-analyzer",
      "text": "Wi-Fi analyzer"
     },
     {
      "id": "2.8/toner-probe",
      "text": "Toner probe"
     },
     {
      "id": "2.8/punchdown-tool",
      "text": "Punchdown tool"
     },
     {
      "id": "2.8/cable-tester",
      "text": "Cable tester"
     },
     {
      "id": "2.8/loopback-plug",
      "text": "Loopback plug"
     },
     {
      "id": "2.8/network-tap",
      "text": "Network tap"
     }
    ]
   }
  ]
 },
 {
  "id": "3",
  "name": "Hardware",
  "sections": [
   {
    "id": "3.1",
    "name": "Compare and contrast display components and attributes.",
    "items": [
     {
      "id": "3.1/types",
      "text": "Types",
      "items": [
       {
        "id": "3.1/types/liquid-crystal-display-lcd",
        "text": "Liquid crystal display (LCD)",
        "items": [
         {
          "id": "3.1/types/liquid-crystal-display-lcd/in-plane-switching-ips",
          "text": "In-plane switching (IPS)"
         },
         {
          "id": "3.1/types/liquid-crystal-display-lcd/twisted-nematic-tn",
          "text": "Twisted nematic (TN)"
         },
         {
          "id": "3.1/types/liquid-crystal-display-lcd/vertical-alignment-va",
          "text": "Vertical alignment (VA)"
         }
        ]
       },
       {
        "id": "3.1/types/organic-light-emitting-diode-oled",
        "text": "Organic light-emitting diode (OLED)"
       },
       {
        "id": "3.1/types/mini-light-emitting-diode-mini-led",
        "text": "Mini light-emitting diode (Mini-LED)"
       }
      ]
     },
     {
      "id": "3.1/touch-screen-digitizer",
      "text": "Touch screen/digitizer"
     },
     {
      "id": "3.1/inverter",
      "text": "Inverter"
     },
     {
      "id": "3.1/attributes",
      "text": "Attributes",
      "items": [
       {
        "id": "3.1/attributes/pixel-density",
        "text": "Pixel density"
       },
       {
        "id": "3.1/attributes/refresh-rates",
        "text": "Refresh rates"
       },
       {
        "id": "3.1/attributes/screen-resolution",
        "text": "Screen resolution"
       },
       {
        "id": "3.1/attributes/color-gamut",
        "text": "Color gamut"
       }
      ]
     }
    ]
   },
   {
    "id": "3.2",
    "name": "Summarize basic cable types and their connectors, features, and purposes.",
    "items": [
     {
      "id": "3.2/network-cables",
      "text": "Network cables",
      "items": [
       {
        "id": "3.2/network-cables/copper",
        "text": "Copper",
        "items": [
         {
          "id": "3.2/network-cables/copper/categories",
          "text": "Categories",
          "items": [
           {
            "id": "3.2/network-cables/copper/categories/t568a-t568b-standards",
            "text": "T568A/T568B standards"
           }
          ]
         },
         {
          "id": "3.2/network-cables/copper/coaxial",
          "text": "Coaxial"
         },
         {
          "id": "3.2/network-cables/copper/shielded-twisted-pair",
          "text": "Shielded twisted pair",
          "items": [
           {
            "id": "3.2/network-cables/copper/shielded-twisted-pair/direct-burial",
            "text": "Direct burial"
           }
          ]
         },
         {
          "id": "3.2/network-cables/copper/unshielded-twisted-pair",
          "text": "Unshielded twisted pair"
         }
        ]
       },
       {
        "id": "3.2/network-cables/plenum-rated",
        "text": "Plenum-rated"
       },
       {
        "id": "3.2/network-cables/optical",
        "text": "Optical",
        "items": [
         {
          "id": "3.2/network-cables/optical/single-mode",
          "text": "Single-mode"
         },
         {
          "id": "3.2/network-cables/optical/multimode",
          "text": "Multimode"
         }
        ]
       }
      ]
     },
     {
      "id": "3.2/peripheral-cables",
      "text": "Peripheral cables",
      "items": [
       {
        "id": "3.2/peripheral-cables/usb-2-0",
        "text": "USB 2.0"
       },
       {
        "id": "3.2/peripheral-cables/usb-3-0",
        "text": "USB 3.0"
       },
       {
        "id": "3.2/peripheral-cables/serial",
        "text": "Serial"
       },
       {
        "id": "3.2/peripheral-cables/thunderbolt",
        "text": "Thunderbolt"
       }
      ]
     },
     {
      "id": "3.2/video-cables",
      "text": "Video cables",
      "items": [
       {
        "id": "3.2/video-cables/high-definition-multimedia-interface-hdmi",
        "text": "High-definition Multimedia Interface (HDMI)"
       },
       {
        "id": "3.2/video-cables/displayport",
        "text": "DisplayPort"
       },
       {
        "id": "3.2/video-cables/digital-visual-interface-dvi",
        "text": "Digital Visual Interface (DVI)"
       },
       {
        "id": "3.2/video-cables/video-graphics-array-vga",
        "text": "Video Graphics Array (VGA)"
       },
       {
        "id": "3.2/video-cables/usb-c",
        "text": "USB-C"
       }
      ]
     },
     {
      "id": "3.2/hard-drive-cables",
      "text": "Hard drive cables",
      "items": [
       {
        "id": "3.2/hard-drive-cables/serial-advanced-technology-attachment-sata",
        "text": "Serial Advanced Technology Attachment (SATA)"
       },
       {
        "id": "3.2/hard-drive-cables/external-sata-esata",
        "text": "External SATA (eSATA)"
       }
      ]
     },
     {
      "id": "3.2/adapters",
      "text": "Adapters"
     },
     {
      "id": "3.2/connector-types",
      "text": "Connector types",
      "items": [
       {
        "id": "3.2/connector-types/rj11",
        "text": "RJ11"
       },
       {
        "id": "3.2/connector-types/rj45",
        "text": "RJ45"
       },
       {
        "id": "3.2/connector-types/f-type",
        "text": "F-type"
       },
       {
        "id": "3.2/connector-types/straight-tip-st",
        "text": "Straight tip (ST)"
       },
       {
        "id": "3.2/connector-types/subscriber-connector-sc",
        "text": "Subscriber connector (SC)"
       },
       {
        "id": "3.2/connector-types/lucent-connector-lc",
        "text": "Lucent connector (LC)"
       },
       {
        "id": "3.2/connector-types/punchdown-block",
        "text": "Punchdown block"
       },
       {
        "id": "3.2/connector-types/microusb",
        "text": "MicroUSB"
       },
       {
        "id": "3.2/connector-types/miniusb",
        "text": "MiniUSB"
       },
       {
        "id": "3.2/connector-types/usb-c",
        "text": "USB-C"
       },
       {
        "id": "3.2/connector-types/molex",
        "text": "Molex"
       },
       {
        "id": "3.2/connector-types/lightning",
        "text": "Lightning"
       },
       {
        "id": "3.2/connector-types/db9",
        "text": "DB9"
       }
      ]
     }
    ]
   },
   {
    "id": "3.3",
    "name": "Compare and contrast RAM characteristics.",
    "items": [
     {
      "id": "3.3/form-factors",
      "text": "Form factors",
      "items": [
       {
        "id": "3.3/form-factors/small-outline-dual-in-line-memory-module-sodimm",
        "text": "Small Outline Dual In-line Memory Module (SODIMM)"
       },
       {
        "id": "3.3/form-factors/dual-in-line-memory-module-dimm",
        "text": "Dual In-line Memory Module (DIMM)"
       }
      ]
     },
     {
      "id": "3.3/double-data-rate-ddr-iterations",
      "text": "Double Data Rate (DDR) iterations"
     },
     {
      "id": "3.3/error-correcting-code-ecc-vs-non-ecc-ram",
      "text": "Error-correcting code (ECC) vs. non-ECC RAM"
     },
     {
      "id": "3.3/channel-configurations",
      "text": "Channel configurations"
     }
    ]
   },
   {
    "id": "3.4",
    "name": "Compare and contrast storage devices.",
    "items": [
     {
      "id": "3.4/hard-drives",
      "text": "Hard drives",
      "items": [
       {
        "id": "3.4/hard-drives/spindle-speeds",
        "text": "Spindle speeds"
       },
       {
        "id": "3.4/hard-drives/form-factors",
        "text": "Form factors",
        "items": [
         {
          "id": "3.4/hard-drives/form-factors/2-5-inch",
          "text": "2.5-inch"
         },
         {
          "id": "3.4/hard-drives/form-factors/3-5-inch",
          "text": "3.5-inch"
         }
        ]
       }
      ]
     },
     {
      "id": "3.4/solid-state-drives",
      "text": "Solid-state drives",
      "items": [
       {
        "id": "3.4/solid-state-drives/communications-interfaces",
        "text": "Communications interfaces",
        "items": [
         {
          "id": "3.4/solid-state-drives/communications-interfaces/non-volatile-memory-express-nvme",
          "text": "Non-volatile Memory Express (NVMe)"
         },
         {
          "id": "3.4/solid-state-drives/communications-interfaces/sata",
          "text": "SATA"
         },
         {
          "id": "3.4/solid-state-drives/communications-interfaces/peripheral-component-interconnect-express-pcie",
          "text": "Peripheral Component Interconnect Express (PCIe)"
         },
         {
          "id": "3.4/solid-state-drives/communications-interfaces/serial-attached-scsi-small-computer-system-interface-sas",
          "text": "Serial Attached SCSI [Small Computer System Interface] (SAS)"
         }
        ]
       },
       {
        "id": "3.4/solid-state-drives/form-factors",
        "text": "Form factors",
        "items": [
         {
          "id": "3.4/solid-state-drives/form-factors/m-2",
          "text": "M.2"
         },
         {
          "id": "3.4/solid-state-drives/form-factors/mini-serial-advanced-technology-attachment-msata",
          "text": "Mini-serial Advanced Technology Attachment (mSATA)"
         }
        ]
       }
      ]
     },
     {
      "id": "3.4/drive-configurations",
      "text": "Drive configurations",
      "items": [
       {
        "id": "3.4/drive-configurations/redundant-array-of-independent-disks-raid-0-1-5-6-10",
        "text": "Redundant Array of Independent Disks (RAID) 0, 1, 5, 6, 10"
       }
      ]
     },
     {
      "id": "3.4/removable-storage",
      "text": "Removable storage",
      "items": [
       {
        "id": "3.4/removable-storage/flash-drives",
        "text": "Flash drives"
       },
       {
        "id": "3.4/removable-storage/memory-cards",
        "text": "Memory cards"
       }
      ]
     },
     {
      "id": "3.4/optical-drives",
      "text": "Optical drives"
     }
    ]
   },
   {
    "id": "3.5",
    "name": "Given a scenario, install and configure motherboards, central processing units (CPUs), and add-on cards.",
    "items": [
     {
      "id": "3.5/motherboard-form-factors",
      "text": "Motherboard form factors",
      "items": [
       {
        "id": "3.5/motherboard-form-factors/advanced-technology-extended-atx",
        "text": "Advanced Technology Extended (ATX)"
       },
       {
        "id": "3.5/motherboard-form-factors/microatx",
        "text": "microATX"
       },
       {
        "id": "3.5/motherboard-form-factors/information-technology-extended-itx",
        "text": "Information Technology eXtended (ITX)"
       }
      ]
     },
     {
      "id": "3.5/motherboard-connector-types",
      "text": "Motherboard connector types",
      "items": [
       {
        "id": "3.5/motherboard-connector-types/peripheral-component-interconnect-pci",
        "text": "Peripheral Component Interconnect (PCI)"
       },
       {
        "id": "3.5/motherboard-connector-types/pcie",
        "text": "PCIe"
       },
       {
        "id": "3.5/motherboard-connector-types/power-connectors",
        "text": "Power connectors"
       },
       {
        "id": "3.5/motherboard-connector-types/sata",
        "text": "SATA"
       },
       {
        "id": "3.5/motherboard-connector-types/esata",
        "text": "eSATA"
       },
       {
        "id": "3.5/motherboard-connector-types/headers",
        "text": "Headers"
       },
       {
        "id": "3.5/motherboard-connector-types/m-2",
        "text": "M.2"
       }
      ]
     },
     {
      "id": "3.5/motherboard-compatibility",
      "text": "Motherboard compatibility",
      "items": [
       {
        "id": "3.5/motherboard-compatibility/cpu-socket-types",
        "text": "CPU socket types",
        "items": [
         {
          "id": "3.5/motherboard-compatibility/cpu-socket-types/advanced-micro-devices-inc-amd",
          "text": "Advanced Micro Devices, Inc. (AMD)"
         },
         {
          "id": "3.5/motherboard-compatibility/cpu-socket-types/intel",
          "text": "Intel"
         }
        ]
       },
       {
        "id": "3.5/motherboard-compatibility/multisocket",
        "text": "Multisocket"
       }
      ]
     },
     {
      "id": "3.5/bios-unified-extensible-firmware-interface-uefi-settings",
      "text": "BIOS/Unified Extensible Firmware Interface (UEFI) settings",
      "items": [
       {
        "id": "3.5/bios-unified-extensible-firmware-interface-uefi-settings/boot-options",
        "text": "Boot options"
       },
       {
        "id": "3.5/bios-unified-extensible-firmware-interface-uefi-settings/usb-permissions",
        "text": "USB permissions"
       },
       {
        "id": "3.5/bios-unified-extensible-firmware-interface-uefi-settings/trusted-platform-module-tpm-security-features",
        "text": "Trusted Platform Module (TPM) security features"
       },
       {
        "id": "3.5/bios-unified-extensible-firmware-interface-uefi-settings/fan-considerations",
        "text": "Fan considerations"
       },
       {
        "id": "3.5/bios-unified-extensible-firmware-interface-uefi-settings/secure-boot",
        "text": "Secure Boot"
       },
       {
        "id": "3.5/bios-unified-extensible-firmware-interface-uefi-settings/boot-password",
        "text": "Boot password"
       },
       {
        "id": "3.5/bios-unified-extensible-firmware-interface-uefi-settings/bios-password",
        "text": "BIOS password"
       },
       {
        "id": "3.5/bios-unified-extensible-firmware-interface-uefi-settings/temperature-monitoring",
        "text": "Temperature monitoring"
       }
      ]
     },
     {
      "id": "3.5/virtualization-support",
      "text": "Virtualization support"
     },
     {
      "id": "3.5/encryption",
      "text": "Encryption",
      "items": [
       {
        "id": "3.5/encryption/tpm",
        "text": "TPM"
       },
       {
        "id": "3.5/encryption/hardware-security-module-hsm",
        "text": "Hardware security module (HSM)"
       }
      ]
     },
     {
      "id": "3.5/cpu-architecture",
      "text": "CPU architecture",
      "items": [
       {
        "id": "3.5/cpu-architecture/x86-x64",
        "text": "x86/x64"
       },
       {
        "id": "3.5/cpu-architecture/advanced-risc-reduced-instruction-set-computer-machine-arm",
        "text": "Advanced RISC [Reduced Instruction Set Computer] Machine (ARM)"
       },
       {
        "id": "3.5/cpu-architecture/core-configurations",
        "text": "Core configurations"
       }
      ]
     },
     {
      "id": "3.5/expansion-cards",
      "text": "Expansion cards",
      "items": [
       {
        "id": "3.5/expansion-cards/sound-card",
        "text": "Sound card"
       },
       {
        "id": "3.5/expansion-cards/video-card",
        "text": "Video card"
       },
       {
        "id": "3.5/expansion-cards/capture-card",
        "text": "Capture card"
       },
       {
        "id": "3.5/expansion-cards/network-interface-card",
        "text": "Network interface card"
       }
      ]
     },
     {
      "id": "3.5/cooling",
      "text": "Cooling",
      "items": [
       {
        "id": "3.5/cooling/fans",
        "text": "Fans"
       },
       {
        "id": "3.5/cooling/heat-sink",
        "text": "Heat sink"
       },
       {
        "id": "3.5/cooling/thermal-paste-pads",
        "text": "Thermal paste/pads"
       },
       {
        "id": "3.5/cooling/liquid",
        "text": "Liquid"
       }
      ]
     }
    ]
   },
   {
    "id": "3.6",
    "name": "Given a scenario, install the appropriate power supply.",
    "items": [
     {
      "id": "3.6/input-110-120-vac-vs-220-240-vac",
      "text": "Input 110–120 VAC vs. 220–240 VAC"
     },
     {
      "id": "3.6/output-3-3v-vs-5v-vs-12v",
      "text": "Output 3.3V vs. 5V vs. 12V"
     },
     {
      "id": "3.6/20-4-pin-motherboard-connector",
      "text": "20+4 pin motherboard connector"
     },
     {
      "id": "3.6/redundant-power-supply",
      "text": "Redundant power supply"
     },
     {
      "id": "3.6/modular-power-supply",
      "text": "Modular power supply"
     },
     {
      "id": "3.6/wattage-rating",
      "text": "Wattage rating"
     },
     {
      "id": "3.6/energy-efficiency",
      "text": "Energy efficiency"
     }
    ]
   },
   {
    "id": "3.7",
    "name": "Given a scenario, deploy and configure multifunction devices/printers and settings.",
    "items": [
     {
      "id": "3.7/properly-unbox-device-and-consider-set-up-location",
      "text": "Properly unbox device and consider set-up location"
     },
     {
      "id": "3.7/use-appropriate-drivers-for-a-given-operating-system",
      "text": "Use appropriate drivers for a given operating system",
      "items": [
       {
        "id": "3.7/use-appropriate-drivers-for-a-given-operating-system/printer-control-language-pcl-vs-postscript",
        "text": "Printer Control Language (PCL) vs. postscript"
       }
      ]
     },
     {
      "id": "3.7/firmware",
      "text": "Firmware"
     },
     {
      "id": "3.7/device-connectivity",
      "text": "Device connectivity",
      "items": [
       {
        "id": "3.7/device-connectivity/usb",
        "text": "USB"
       },
       {
        "id": "3.7/device-connectivity/ethernet",
        "text": "Ethernet"
       },
       {
        "id": "3.7/device-connectivity/wireless",
        "text": "Wireless"
       }
      ]
     },
     {
      "id": "3.7/public-shared-devices",
      "text": "Public/shared devices",
      "items": [
       {
        "id": "3.7/public-shared-devices/printer-share",
        "text": "Printer share"
       },
       {
        "id": "3.7/public-shared-devices/print-server",
        "text": "Print server"
       }
      ]
     },
     {
      "id": "3.7/configuration-settings",
      "text": "Configuration settings",
      "items": [
       {
        "id": "3.7/configuration-settings/duplex",
        "text": "Duplex"
       },
       {
        "id": "3.7/configuration-settings/orientation",
        "text": "Orientation"
       },
       {
        "id": "3.7/configuration-settings/tray-settings",
        "text": "Tray settings"
       },
       {
        "id": "3.7/configuration-settings/quality",
        "text": "Quality"
       }
      ]
     },
     {
      "id": "3.7/security",
      "text": "Security",
      "items": [
       {
        "id": "3.7/security/user-authentication",
        "text": "User authentication"
       },
       {
        "id": "3.7/security/badging",
        "text": "Badging"
       },
       {
        "id": "3.7/security/audit-logs",
        "text": "Audit logs"
       },
       {
        "id": "3.7/security/secured-prints",
        "text": "Secured prints"
       }
      ]
     },
     {
      "id": "3.7/network-scan-services",
      "text": "Network scan services",
      "items": [
       {
        "id": "3.7/network-scan-services/email",
        "text": "Email"
       },
       {
        "id": "3.7/network-scan-services/smb",
        "text": "SMB"
       },
       {
        "id": "3.7/network-scan-services/cloud-services",
        "text": "Cloud services"
       }
      ]
     },
     {
      "id": "3.7/automatic-document-feeder-adf-flatbed-scanner",
      "text": "Automatic document feeder (ADF)/flatbed scanner"
     }
    ]
   },
   {
    "id": "3.8",
    "name": "Given a scenario, perform appropriate printer maintenance.",
    "items": [
     {
      "id": "3.8/laser",
      "text": "Laser",
      "items": [
       {
        "id": "3.8/laser/maintenance-replace-toner-apply-maintenance-kit-calibrate-and-clean",
        "text": "Maintenance: Replace toner, apply maintenance kit, calibrate, and clean"
       }
      ]
     },
     {
      "id": "3.8/inkjet",
      "text": "Inkjet",
      "items": [
       {
        "id": "3.8/inkjet/ink-cartridge-printhead-roller-and-feeder",
        "text": "Ink cartridge, printhead, roller, and feeder"
       },
       {
        "id": "3.8/inkjet/maintenance-clean-printheads-replace-cartridges-calibrate-and-clear-jams",
        "text": "Maintenance: Clean printheads, replace cartridges, calibrate, and clear jams"
       }
      ]
     },
     {
      "id": "3.8/thermal",
      "text": "Thermal",
      "items": [
       {
        "id": "3.8/thermal/feed-assembly",
        "text": "Feed assembly"
       },
       {
        "id": "3.8/thermal/special-thermal-paper",
        "text": "Special thermal paper"
       },
       {
        "id": "3.8/thermal/maintenance-replace-paper-clean-heating-element-and-remove-debris",
        "text": "Maintenance: Replace paper, clean heating element, and remove debris"
       }
      ]
     },
     {
      "id": "3.8/impact",
      "text": "Impact",
      "items": [
       {
        "id": "3.8/impact/multipart-paper",
        "text": "Multipart paper"
       },
       {
        "id": "3.8/impact/maintenance-replace-ribbon-printhead-and-paper",
        "text": "Maintenance: Replace ribbon, printhead, and paper"
       }
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "4",
  "name": "Virtualization and Cloud Computing",
  "sections": [
   {
    "id": "4.1",
    "name": "Explain virtualization concepts.",
    "items": [
     {
      "id": "4.1/purpose-of-virtual-machines",
      "text": "Purpose of virtual machines",
      "items": [
       {
        "id": "4.1/purpose-of-virtual-machines/sandbox",
        "text": "Sandbox"
       },
       {
        "id": "4.1/purpose-of-virtual-machines/test-development",
        "text": "Test development"
       },
       {
        "id": "4.1/purpose-of-virtual-machines/application-virtualization",
        "text": "Application virtualization",
        "items": [
         {
          "id": "4.1/purpose-of-virtual-machines/application-virtualization/legacy-software-os",
          "text": "Legacy software/OS"
         },
         {
          "id": "4.1/purpose-of-virtual-machines/application-virtualization/cross-platform-virtualization",
          "text": "Cross-platform virtualization"
         }
        ]
       }
      ]
     },
     {
      "id": "4.1/requirements",
      "text": "Requirements",
      "items": [
       {
        "id": "4.1/requirements/security",
        "text": "Security"
       },
       {
        "id": "4.1/requirements/network",
        "text": "Network"
       },
       {
        "id": "4.1/requirements/storage",
        "text": "Storage"
       }
      ]
     },
     {
      "id": "4.1/desktop-virtualization",
      "text": "Desktop virtualization",
      "items": [
       {
        "id": "4.1/desktop-virtualization/virtual-desktop-infrastructure-vdi",
        "text": "Virtual Desktop Infrastructure (VDI)"
       }
      ]
     },
     {
      "id": "4.1/containers",
      "text": "Containers"
     },
     {
      "id": "4.1/hypervisors",
      "text": "Hypervisors",
      "items": [
       {
        "id": "4.1/hypervisors/type-1",
        "text": "Type 1"
       },
       {
        "id": "4.1/hypervisors/type-2",
        "text": "Type 2"
       }
      ]
     }
    ]
   },
   {
    "id": "4.2",
    "name": "Summarize cloud computing concepts.",
    "items": [
     {
      "id": "4.2/common-cloud-models",
      "text": "Common cloud models",
      "items": [
       {
        "id": "4.2/common-cloud-models/private-cloud",
        "text": "Private cloud"
       },
       {
        "id": "4.2/common-cloud-models/public-cloud",
        "text": "Public cloud"
       },
       {
        "id": "4.2/common-cloud-models/hybrid-cloud",
        "text": "Hybrid cloud"
       },
       {
        "id": "4.2/common-cloud-models/community-cloud",
        "text": "Community cloud"
       },
       {
        "id": "4.2/common-cloud-models/infrastructure-as-a-service-iaas",
        "text": "Infrastructure as a service (IaaS)"
       },
       {
        "id": "4.2/common-cloud-models/software-as-a-service-saas",
        "text": "Software as a service (SaaS)"
       },
       {
        "id": "4.2/common-cloud-models/platform-as-a-service-paas",
        "text": "Platform as a service (PaaS)"
       }
      ]
     },
     {
      "id": "4.2/cloud-characteristics",
      "text": "Cloud characteristics",
      "items": [
       {
        "id": "4.2/cloud-characteristics/shared-resources-vs-dedicated-resources",
        "text": "Shared resources vs. dedicated resources"
       },
       {
        "id": "4.2/cloud-characteristics/metered-utilization",
        "text": "Metered utilization",
        "items": [
         {
          "id": "4.2/cloud-characteristics/metered-utilization/ingress-egress",
          "text": "Ingress/egress"
         }
        ]
       },
       {
        "id": "4.2/cloud-characteristics/elasticity",
        "text": "Elasticity"
       },
       {
        "id": "4.2/cloud-characteristics/availability",
        "text": "Availability"
       },
       {
        "id": "4.2/cloud-characteristics/file-synchronization",
        "text": "File synchronization"
       },
       {
        "id": "4.2/cloud-characteristics/multitenancy",
        "text": "Multitenancy"
       }
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "5",
  "name": "Hardware and Network Troubleshooting",
  "sections": [
   {
    "id": "5.1",
    "name": "Given a scenario, troubleshoot motherboards, RAM, CPUs, and power.",
    "items": [
     {
      "id": "5.1/common-symptoms",
      "text": "Common symptoms",
      "items": [
       {
        "id": "5.1/common-symptoms/power-on-self-test-post-beeps",
        "text": "Power-on self-test (POST) beeps"
       },
       {
        "id": "5.1/common-symptoms/proprietary-crash-screens",
        "text": "Proprietary crash screens"
       },
       {
        "id": "5.1/common-symptoms/blank-screen",
        "text": "Blank screen"
       },
       {
        "id": "5.1/common-symptoms/no-power",
        "text": "No power"
       },
       {
        "id": "5.1/common-symptoms/sluggish-performance",
        "text": "Sluggish performance"
       },
       {
        "id": "5.1/common-symptoms/overheating",
        "text": "Overheating"
       },
       {
        "id": "5.1/common-symptoms/burning-smell",
        "text": "Burning smell"
       },
       {
        "id": "5.1/common-symptoms/random-shutdown",
        "text": "Random shutdown"
       },
       {
        "id": "5.1/common-symptoms/application-crashes",
        "text": "Application crashes"
       },
       {
        "id": "5.1/common-symptoms/unusual-noise",
        "text": "Unusual noise"
       },
       {
        "id": "5.1/common-symptoms/capacitor-swelling",
        "text": "Capacitor swelling"
       },
       {
        "id": "5.1/common-symptoms/inaccurate-system-date-time",
        "text": "Inaccurate system date/time"
       }
      ]
     }
    ]
   },
   {
    "id": "5.2",
    "name": "Given a scenario, troubleshoot drive and RAID issues.",
    "items": [
     {
      "id": "5.2/common-symptoms",
      "text": "Common symptoms",
      "items": [
       {
        "id": "5.2/common-symptoms/light-emitting-diode-led-status-indicators",
        "text": "Light-emitting diode (LED) status indicators"
       },
       {
        "id": "5.2/common-symptoms/grinding-noises",
        "text": "Grinding noises"
       },
       {
        "id": "5.2/common-symptoms/clicking-sounds",
        "text": "Clicking sounds"
       },
       {
        "id": "5.2/common-symptoms/bootable-device-not-found",
        "text": "Bootable device not found"
       },
       {
        "id": "5.2/common-symptoms/data-loss-corruption",
        "text": "Data loss/corruption"
       },
       {
        "id": "5.2/common-symptoms/raid-failure",
        "text": "RAID failure"
       },
       {
        "id": "5.2/common-symptoms/self-monitoring-and-reporting-technology-s-m-a-r-t-failure",
        "text": "Self-monitoring and Reporting Technology (S.M.A.R.T.) failure"
       },
       {
        "id": "5.2/common-symptoms/extended-read-write-times",
        "text": "Extended read/write times"
       },
       {
        "id": "5.2/common-symptoms/low-performance-input-output-operations-per-second-iops",
        "text": "Low performance input/output operations per second (IOPS)"
       },
       {
        "id": "5.2/common-symptoms/missing-drives-in-os",
        "text": "Missing drives in OS"
       },
       {
        "id": "5.2/common-symptoms/array-missing",
        "text": "Array missing"
       },
       {
        "id": "5.2/common-symptoms/audible-alarms",
        "text": "Audible alarms"
       }
      ]
     }
    ]
   },
   {
    "id": "5.3",
    "name": "Given a scenario, troubleshoot video, projector, and display issues.",
    "items": [
     {
      "id": "5.3/common-symptoms",
      "text": "Common symptoms",
      "items": [
       {
        "id": "5.3/common-symptoms/incorrect-input-source",
        "text": "Incorrect input source"
       },
       {
        "id": "5.3/common-symptoms/physical-cabling-issues",
        "text": "Physical cabling issues"
       },
       {
        "id": "5.3/common-symptoms/burnt-out-bulb",
        "text": "Burnt-out bulb"
       },
       {
        "id": "5.3/common-symptoms/fuzzy-image",
        "text": "Fuzzy image"
       },
       {
        "id": "5.3/common-symptoms/display-burn-in",
        "text": "Display burn-in"
       },
       {
        "id": "5.3/common-symptoms/dead-pixels",
        "text": "Dead pixels"
       },
       {
        "id": "5.3/common-symptoms/flashing-screen",
        "text": "Flashing screen"
       },
       {
        "id": "5.3/common-symptoms/incorrect-color-display",
        "text": "Incorrect color display"
       },
       {
        "id": "5.3/common-symptoms/audio-issues",
        "text": "Audio issues"
       },
       {
        "id": "5.3/common-symptoms/dim-image",
        "text": "Dim image"
       },
       {
        "id": "5.3/common-symptoms/intermittent-projector-shutdown",
        "text": "Intermittent projector shutdown"
       },
       {
        "id": "5.3/common-symptoms/sizing-issues",
        "text": "Sizing issues"
       },
       {
        "id": "5.3/common-symptoms/distorted-image",
        "text": "Distorted image"
       }
      ]
     }
    ]
   },
   {
    "id": "5.4",
    "name": "Given a scenario, troubleshoot common mobile device issues.",
    "items": [
     {
      "id": "5.4/common-symptoms",
      "text": "Common symptoms",
      "items": [
       {
        "id": "5.4/common-symptoms/poor-battery-health",
        "text": "Poor battery health"
       },
       {
        "id": "5.4/common-symptoms/swollen-battery",
        "text": "Swollen battery"
       },
       {
        "id": "5.4/common-symptoms/broken-screen",
        "text": "Broken screen"
       },
       {
        "id": "5.4/common-symptoms/improper-charging",
        "text": "Improper charging"
       },
       {
        "id": "5.4/common-symptoms/poor-no-connectivity",
        "text": "Poor/no connectivity"
       },
       {
        "id": "5.4/common-symptoms/liquid-damage",
        "text": "Liquid damage"
       },
       {
        "id": "5.4/common-symptoms/overheating",
        "text": "Overheating"
       },
       {
        "id": "5.4/common-symptoms/digitizer-issues",
        "text": "Digitizer issues"
       },
       {
        "id": "5.4/common-symptoms/physically-damaged-ports",
        "text": "Physically damaged ports"
       },
       {
        "id": "5.4/common-symptoms/malware",
        "text": "Malware"
       },
       {
        "id": "5.4/common-symptoms/cursor-drift-touch-calibration",
        "text": "Cursor drift/touch calibration"
       },
       {
        "id": "5.4/common-symptoms/unable-to-install-new-applications",
        "text": "Unable to install new applications"
       },
       {
        "id": "5.4/common-symptoms/stylus-does-not-work",
        "text": "Stylus does not work"
       },
       {
        "id": "5.4/common-symptoms/degraded-performance",
        "text": "Degraded performance"
       }
      ]
     }
    ]
   },
   {
    "id": "5.5",
    "name": "Given a scenario, troubleshoot network issues.",
    "items": [
     {
      "id": "5.5/common-symptoms",
      "text": "Common symptoms",
      "items": [
       {
        "id": "5.5/common-symptoms/intermittent-wireless-connectivity",
        "text": "Intermittent wireless connectivity"
       },
       {
        "id": "5.5/common-symptoms/slow-network-speeds",
        "text": "Slow network speeds"
       },
       {
        "id": "5.5/common-symptoms/limited-connectivity",
        "text": "Limited connectivity"
       },
       {
        "id": "5.5/common-symptoms/jitter",
        "text": "Jitter"
       },
       {
        "id": "5.5/common-symptoms/poor-voice-over-internet-protocol-voip-quality",
        "text": "Poor Voice over Internet Protocol (VoIP) quality"
       },
       {
        "id": "5.5/common-symptoms/port-flapping",
        "text": "Port flapping"
       },
       {
        "id": "5.5/common-symptoms/high-latency",
        "text": "High latency"
       },
       {
        "id": "5.5/common-symptoms/external-interference",
        "text": "External interference"
       },
       {
        "id": "5.5/common-symptoms/authentication-failures",
        "text": "Authentication failures"
       },
       {
        "id": "5.5/common-symptoms/intermittent-internet-connectivity",
        "text": "Intermittent internet connectivity"
       }
      ]
     }
    ]
   },
   {
    "id": "5.6",
    "name": "Given a scenario, troubleshoot printer issues.",
    "items": [
     {
      "id": "5.6/lines-down-the-printed-pages",
      "text": "Lines down the printed pages"
     },
     {
      "id": "5.6/garbled-print",
      "text": "Garbled print"
     },
     {
      "id": "5.6/paper-jams",
      "text": "Paper jams"
     },
     {
      "id": "5.6/faded-prints",
      "text": "Faded prints"
     },
     {
      "id": "5.6/paper-not-feeding",
      "text": "Paper not feeding"
     },
     {
      "id": "5.6/multipage-misfeed",
      "text": "Multipage misfeed"
     },
     {
      "id": "5.6/multiple-prints-pending-in-queue",
      "text": "Multiple prints pending in queue"
     },
     {
      "id": "5.6/speckling-on-printed-pages",
      "text": "Speckling on printed pages"
     },
     {
      "id": "5.6/double-echo-images-on-the-print",
      "text": "Double/echo images on the print"
     },
     {
      "id": "5.6/grinding-noise",
      "text": "Grinding noise"
     },
     {
      "id": "5.6/finishing-issues",
      "text": "Finishing issues",
      "items": [
       {
        "id": "5.6/finishing-issues/staple-jams",
        "text": "Staple jams"
       },
       {
        "id": "5.6/finishing-issues/hole-punch",
        "text": "Hole punch"
       }
      ]
     },
     {
      "id": "5.6/incorrect-page-orientation",
      "text": "Incorrect page orientation"
     },
     {
      "id": "5.6/tray-not-recognized",
      "text": "Tray not recognized"
     },
     {
      "id": "5.6/connectivity-issues",
      "text": "Connectivity issues"
     },
     {
      "id": "5.6/frozen-print-queue",
      "text": "Frozen print queue"
     }
    ]
   }
  ]
 }
];
