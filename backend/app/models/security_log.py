# from datetime import datetime

# from sqlalchemy import BigInteger, DateTime, String, Text
# from sqlalchemy.dialects.postgresql import INET
# from sqlalchemy.orm import Mapped, mapped_column

# from backend.app.database.base import Base


# class SecurityLog(Base):
#     __tablename__ = "security_logs"

#     id: Mapped[int] = mapped_column(
#         BigInteger,
#         primary_key=True
#     )

#     timestamp: Mapped[datetime] = mapped_column(
#         DateTime(timezone=True),
#         nullable=False
#     )

#     user_name: Mapped[str | None] = mapped_column(
#         String(100)
#     )

#     device_id: Mapped[str | None] = mapped_column(
#         String(100)
#     )

#     source_ip: Mapped[str | None] = mapped_column(
#         INET
#     )

#     destination_ip: Mapped[str | None] = mapped_column(
#         INET
#     )

#     action: Mapped[str] = mapped_column(
#         String(100),
#         nullable=False
#     )

#     status: Mapped[str | None] = mapped_column(
#         String(50)
#     )

#     severity: Mapped[str | None] = mapped_column(
#         String(20)
#     )

#     message: Mapped[str | None] = mapped_column(
#         Text
#     )

#     created_at: Mapped[datetime] = mapped_column(
#         DateTime(timezone=True),
#         nullable=False
#     )
from datetime import datetime

from sqlalchemy import BigInteger, DateTime, String, Text, text
from sqlalchemy.dialects.postgresql import INET
from sqlalchemy.orm import Mapped, mapped_column

from backend.app.database.base import Base


class SecurityLog(Base):
    __tablename__ = "security_logs"

    id: Mapped[int] = mapped_column(
        BigInteger,
        primary_key=True
    )

    timestamp: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        nullable=False,
        server_default=text("CURRENT_TIMESTAMP")
    )

    user_name: Mapped[str | None] = mapped_column(
        String(100)
    )

    device_id: Mapped[str | None] = mapped_column(
        String(100)
    )

    source_ip: Mapped[str | None] = mapped_column(
        INET
    )

    destination_ip: Mapped[str | None] = mapped_column(
        INET
    )

    action: Mapped[str] = mapped_column(
        String(100),
        nullable=False
    )

    status: Mapped[str | None] = mapped_column(
        String(50)
    )

    severity: Mapped[str | None] = mapped_column(
        String(20)
    )

    message: Mapped[str | None] = mapped_column(
        Text
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        nullable=False,
        server_default=text("CURRENT_TIMESTAMP")
    )