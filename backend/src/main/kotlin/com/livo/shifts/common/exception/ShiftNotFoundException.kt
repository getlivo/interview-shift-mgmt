package com.livo.shifts.common.exception

class ShiftNotFoundException(id: Long) : RuntimeException("Shift not found: $id")
