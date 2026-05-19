export function successResponse(data: unknown) {
    return Response.json({
        success: true,
        data,
    });
}

export function errorResponse(message: string, status = 400) {
    return Response.json(
        {
            success: false,
            message,
        },
        {
            status,
        },
    );
}