import { motion } from 'framer-motion'
import { EASE } from '@/lib/motion'

/**
 * Engineering-plot style integration diagram.
 * FIELD → CONTROLLER → SUPERVISOR → CLIENT
 */
export default function IntegrationDiagram() {
  return (
    <div className="diagram-wrap" aria-label="System architecture: field devices to supervisor and dashboard">
      <motion.svg
        viewBox="0 0 600 320"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <title>Integration architecture diagram</title>
        <desc>
          Field devices connect via Modbus and BACnet MS/TP to field controllers, then via BACnet/IP
          to a supervisor, then to a dashboard.
        </desc>

        {/* Column labels */}
        <g fontFamily="JetBrains Mono, monospace" fontSize="9" fill="var(--muted)" letterSpacing="1.2">
          <text x="60" y="20">FIELD</text>
          <text x="220" y="20">CONTROLLER</text>
          <text x="390" y="20">SUPERVISOR</text>
          <text x="520" y="20">CLIENT</text>
        </g>

        {/* Column dividers */}
        <g stroke="var(--rule)" strokeDasharray="2 4">
          <line x1="170" y1="30" x2="170" y2="300" />
          <line x1="340" y1="30" x2="340" y2="300" />
          <line x1="490" y1="30" x2="490" y2="300" />
        </g>

        {/* Field devices */}
        <motion.g
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill="var(--ink)"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } },
          }}
        >
          {[
            { y: 50,  label: 'Sensor · Temp'    },
            { y: 100, label: 'Sensor · DP'      },
            { y: 150, label: 'Actuator · Valve' },
            { y: 200, label: 'Meter · kWh'      },
            { y: 250, label: 'VFD'              },
          ].map(d => (
            <motion.g
              key={d.label}
              variants={{
                hidden: { opacity: 0, x: -8 },
                visible: { opacity: 1, x: 0, transition: { duration: 0.45, ease: EASE } },
              }}
            >
              <rect x="20" y={d.y} width="120" height="38" fill="none" stroke="var(--ink)" />
              <text x="32" y={d.y + 23}>{d.label}</text>
            </motion.g>
          ))}
        </motion.g>

        {/* Controllers */}
        <motion.g
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill="var(--ink)"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, delay: 0.5, ease: EASE }}
        >
          <rect x="200" y="80" width="120" height="60" fill="var(--surface-2)" stroke="var(--ink)" strokeWidth="1.4" />
          <text x="212" y="103">DDC · Plant</text>
          <text x="212" y="120" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="var(--muted)">PLT-01</text>

          <rect x="200" y="160" width="120" height="60" fill="var(--surface-2)" stroke="var(--ink)" strokeWidth="1.4" />
          <text x="212" y="183">DDC · Zones</text>
          <text x="212" y="200" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="var(--muted)">ZON-01</text>
        </motion.g>

        {/* Supervisor */}
        <motion.g
          initial={{ opacity: 0, x: 12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, delay: 0.75, ease: EASE }}
        >
          <rect x="370" y="120" width="120" height="80" fill="var(--accent)" stroke="var(--accent)" />
          <text x="382" y="148" fontFamily="Inter, sans-serif" fontSize="11" fill="#F6F6F4">Supervisor</text>
          <text x="382" y="166" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="rgba(246,246,244,0.6)">BMS-SVR</text>
          <text x="382" y="184" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="rgba(246,246,244,0.6)">Graphics · Trends</text>
        </motion.g>

        {/* Client */}
        <motion.g
          fontFamily="Inter, sans-serif"
          fontSize="11"
          fill="var(--ink)"
          initial={{ opacity: 0, x: 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, delay: 0.95, ease: EASE }}
        >
          <rect x="520" y="130" width="60" height="60" fill="none" stroke="var(--ink)" />
          <text x="530" y="165">Dashboard</text>
        </motion.g>

        {/* Lines: field → controllers */}
        <motion.g
          stroke="var(--ink)"
          strokeWidth="1"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
        >
          <path d="M140 69 L200 110" />
          <path d="M140 119 L200 115" />
          <path d="M140 169 L200 125" />
          <path d="M140 219 L200 185" />
          <path d="M140 269 L200 200" />
        </motion.g>

        {/* Lines: controllers → supervisor */}
        <motion.g
          stroke="var(--ink)"
          strokeWidth="1.4"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, delay: 0.75, ease: EASE }}
        >
          <path d="M320 110 L370 145" />
          <path d="M320 190 L370 175" />
        </motion.g>

        {/* Line: supervisor → client */}
        <motion.path
          d="M490 160 L520 160"
          stroke="var(--ink)"
          strokeWidth="1.4"
          fill="none"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4, delay: 1.0, ease: EASE }}
        />

        {/* Travelling data dots */}
        {[
          { from: { x: 140, y: 69 },  to: { x: 200, y: 110 }, delay: 1.4 },
          { from: { x: 320, y: 110 }, to: { x: 370, y: 145 }, delay: 1.7 },
          { from: { x: 490, y: 160 }, to: { x: 520, y: 160 }, delay: 2.0 },
        ].map((d, i) => (
          <motion.circle
            key={i}
            r="2"
            fill="var(--accent)"
            initial={{ opacity: 0 }}
            animate={{
              cx: [d.from.x, d.to.x, d.to.x],
              cy: [d.from.y, d.to.y, d.to.y],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 1.6,
              repeat: Infinity,
              delay: d.delay,
              ease: 'easeInOut',
              repeatDelay: 1.4,
            }}
          />
        ))}

        {/* Protocol labels */}
        <g fontFamily="JetBrains Mono, monospace" fontSize="9" fill="var(--muted)" letterSpacing="0.6">
          <text x="146" y="60">Modbus RTU</text>
          <text x="146" y="190">M-Bus</text>
          <text x="324" y="100">BACnet/IP</text>
          <text x="324" y="208">BACnet MS/TP</text>
          <text x="495" y="155">HTTPS</text>
        </g>

        {/* Bottom legend */}
        <g fontFamily="JetBrains Mono, monospace" fontSize="9" fill="var(--muted)">
          <text x="20" y="310">FIG. 01 / INTEGRATION ARCHITECTURE — REPRESENTATIVE</text>
        </g>
      </motion.svg>

      <div className="proto-list">
        {['BACnet/IP', 'BACnet MS/TP', 'Modbus RTU', 'Modbus TCP', 'M-Bus', 'OPC UA'].map(p => (
          <span key={p} className="tag">{p}</span>
        ))}
      </div>
    </div>
  )
}
