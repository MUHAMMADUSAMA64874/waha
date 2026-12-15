import {
  Controller,
  Delete,
  Get,
  HttpStatus,
  Post,
  Req,
  Res,
} from '@nestjs/common';
import { ApiExcludeEndpoint } from '@nestjs/swagger';
import type { Request, Response } from 'express';
import { McpService } from '../mcp.service';

@Controller('mcp')
export class McpController {
  constructor(private readonly mcp: McpService) {}

  @Post()
  post(@Req() req: Request, @Res() res: Response) {
    return this.mcp.handlePost(req, res);
  }

  @Get()
  @ApiExcludeEndpoint()
  get(@Res() res: Response) {
    return this.methodNotAllowed(res);
  }

  @Delete()
  @ApiExcludeEndpoint()
  delete(@Res() res: Response) {
    return this.methodNotAllowed(res);
  }

  private methodNotAllowed(res: Response) {
    // Stateless MCP supports neither a standalone SSE stream nor session deletion.
    return res.status(HttpStatus.METHOD_NOT_ALLOWED).set('Allow', 'POST').end();
  }
}
